import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import client from '../api/client';
import { PageHero } from './_hero.jsx';
import { useSite } from '../api/SiteContext';
import Seo from '../components/Seo';

export default function Contact() {
  const [params] = useSearchParams();
  const { content } = useSite();
  const info = content?.contact || {};
  const email = info.email || 'rvmaitech2026@gmail.com';
  const phone = info.phone || '+91 70520 50656';
  const address = info.address || 'Sharmik Vihar, Sector 31, Faridabad, Haryana — 121003, India';
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const prod = params.get('product');
    const subj = params.get('subject');
    if (prod) {
      setForm((f) => ({
        ...f,
        subject: `Demo & Quotation Request: ${prod}`,
        message: `Hello RvmAiTech team,\n\nWe would like to schedule a live demo and request a quotation for ${prod}. Please share technical specifications and next steps.\n\nThank you.`,
      }));
    } else if (subj) {
      setForm((f) => ({ ...f, subject: subj }));
    }
  }, [params]);

  function setF(patch) { setForm((f) => ({ ...f, ...patch })); }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) { setErr('Please enter your name.'); return; }
    if (!form.phone.trim() && !form.email.trim()) { setErr('Please provide your phone/WhatsApp number or email so we can reach you.'); return; }
    setBusy(true); setErr('');
    try {
      await client.post('/contact', { ...form, source: 'Website Contact Page' });
      setSent(true);
    } catch (ex) {
      setErr(ex?.response?.data?.message || 'Could not send message — please try again or message us directly on WhatsApp.');
    } finally { setBusy(false); }
  }

  return (
    <>
      <Seo
        title="Contact Us & Book a Demo"
        description="Contact RvmAiTech in Faridabad for MDMS machine monitoring, PLC edge dataloggers, AI Smart Parking, or Smart Home Automation demos and quotations."
        path="/contact"
      />
      <PageHero kicker="Get in touch" title="Contact RvmAiTech" sub="Book a live demo or request a technical quote for MDMS, PLC dataloggers, or AI Smart Parking." />
      <section><div className="wrap contact-grid">
        <div className="contact-info">
          <div className="cinfo">
            <span className="ci-ico">☎</span>
            <div>
              <b>Phone</b><br />
              <a href={`tel:${phone.replace(/\s+/g, '')}`} style={{ color: 'inherit', textDecoration: 'none' }}>{phone}</a>
            </div>
          </div>
          <div className="cinfo">
            <span className="ci-ico">✉</span>
            <div>
              <b>Business Email</b><br />
              <a href={`mailto:${email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{email}</a>
            </div>
          </div>
          <div className="cinfo">
            <span className="ci-ico">⚑</span>
            <div>
              <b>Faridabad Office</b><br />
              <span>{address}</span>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <a
              href="https://wa.me/917052050656?text=Hello%20RvmAiTech%20Team!%20I%20would%20like%20to%20book%20a%20demo%20or%20discuss%20an%20automation%20requirement."
              target="_blank"
              rel="noreferrer"
              className="btn"
              style={{
                width: '100%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                background: '#16a34a',
                color: '#ffffff',
                border: 'none',
                fontWeight: 700,
                padding: '12px 18px',
                borderRadius: 10,
                textDecoration: 'none',
              }}
            >
              <span>💬 Chat Directly on WhatsApp (+91 70520 50656)</span>
            </a>
          </div>
        </div>

        <div className="contact-form">
          {sent ? (
            <div className="sent-box">
              <div className="sent-tick">✓</div>
              <h3>Thank You — Enquiry Received!</h3>
              <p className="muted">Our engineering team in Faridabad will connect with you shortly via phone or WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              {err && <div className="form-err">{err}</div>}
              <div className="f-grid">
                <label>Name *<input required placeholder="Your full name" value={form.name} onChange={(e) => setF({ name: e.target.value })} /></label>
                <label>Phone / WhatsApp *<input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setF({ phone: e.target.value })} /></label>
                <label>Business Email<input type="email" placeholder="name@company.com" value={form.email} onChange={(e) => setF({ email: e.target.value })} /></label>
                <label>Topic / Product<input placeholder="e.g. MDMS Demo, Smart Parking, Datalogger" value={form.subject} onChange={(e) => setF({ subject: e.target.value })} /></label>
              </div>
              <label className="full">Requirement Details<textarea rows="4" placeholder="Tell us your machine count, PLC brand, parking slots, or project timeline..." value={form.message} onChange={(e) => setF({ message: e.target.value })} /></label>
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Send Enquiry & Request Demo'}</button>
            </form>
          )}
        </div>
      </div></section>
    </>
  );
}
