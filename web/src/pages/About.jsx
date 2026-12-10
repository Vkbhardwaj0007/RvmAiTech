import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Users } from 'lucide-react';
import client from '../api/client';
import { useSite } from '../api/SiteContext';
import { getSiteContact } from '../api/contactInfo';
import { PageHero } from './_hero.jsx';
import Seo from '../components/Seo';

export default function About() {
  const { content } = useSite();
  const info = getSiteContact(content);
  const [a, setA] = useState(null);
  useEffect(() => { client.get('/site/about').then((r) => setA(r.data.value)).catch(() => {}); }, []);
  const heading = a?.heading || 'In-House Industrial Automation & AI Engineering from Faridabad';
  const body = a?.body || '';

  return (
    <>
      <Seo
        title="About Us"
        description="Learn about RvmAiTech — our Faridabad-based embedded electronics, PLC integration, MDMS machine monitoring, and AI Smart Parking engineering team."
        path="/about"
      />
      <PageHero kicker="Who we are" title="About RvmAiTech" sub="Practical industrial hardware, PLC telemetry, and AI vision systems engineered end-to-end in Faridabad, India." />

      <section><div className="wrap about-grid">
        <div>
          <h2 style={{ color: 'var(--navy)' }}>{heading}</h2>
          {body ? body.split(/\n\n+/).map((p, i) => <p className="muted" key={i}>{p}</p>) : (
            <>
              <p className="muted">
                <b>RvmAiTech</b> is an industrial automation and embedded IoT engineering company headquartered in <b>Faridabad, Haryana</b>. We design and build both the physical DIN-rail edge hardware and the live monitoring software required to digitize factory floors and commercial parking facilities.
              </p>
              <p className="muted">
                Our core focus is practical shop-floor reliability: connecting legacy and modern PLCs (Siemens, Mitsubishi, Delta, Omron, Allen-Bradley) to our <b>MDMS (Machine Data Management System)</b> without modifying validated PLC code, and deploying <b>AI ANPR Smart Parking</b> systems with automated barriers and transparent UPI billing.
              </p>
            </>
          )}

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <Link to="/leadership" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Users size={16} /> Meet Our Team &amp; Leadership
            </Link>
            <Link to="/contact" className="btn btn-ghost" style={{ border: '1.5px solid #cbd5e1', color: '#0d2649' }}>
              Visit or Contact Us
            </Link>
          </div>
        </div>

        <div className="about-stats">
          {a?.mission && <div className="stat"><b>Mission</b><span>{a.mission}</span></div>}
          {a?.vision && <div className="stat"><b>Vision</b><span>{a.vision}</span></div>}
          <div className="stat"><b>MDMS &amp; PLC</b><span>Non-intrusive edge dataloggers &amp; live OEE</span></div>
          <div className="stat"><b>AI Smart Parking</b><span>ANPR cameras, barriers &amp; UPI billing</span></div>
          <div className="stat"><b>Smart Building IoT</b><span>Offline-first DIN-rail &amp; retrofit relays</span></div>
          <div className="stat"><b>Headquarters</b><span>Sector 31, Faridabad, Haryana (NCR)</span></div>
        </div>
      </div></section>

      {/* Office & Engineering Hub Strip */}
      <section className="soft" style={{ padding: '56px 0' }}>
        <div className="wrap">
          <div style={{ background: '#ffffff', border: '1px solid #d4e3f8', borderRadius: 16, padding: '28px 30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
            <div>
              <div className="sec-kicker" style={{ fontSize: 12 }}>Engineering Lab &amp; Office</div>
              <h3 style={{ color: '#0d2649', margin: '6px 0 10px', fontSize: 22 }}>Visit RvmAiTech in Faridabad</h3>
              <p style={{ color: '#52637a', margin: 0, fontSize: 14.5, lineHeight: 1.65 }}>
                Test our physical DIN-rail controllers, view live MDMS dashboards, and discuss your plant or parking layout directly with our engineers.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14.5, color: '#2a3a52' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <MapPin size={18} color="#f47b20" style={{ flexShrink: 0, marginTop: 2 }} />
                <span><b>Address:</b> {info.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={18} color="#1351b4" style={{ flexShrink: 0 }} />
                <a href={info.phoneHref} style={{ color: '#0d2649', fontWeight: 600 }}>{info.phone}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={18} color="#1351b4" style={{ flexShrink: 0 }} />
                <a href={`mailto:${info.email}`} style={{ color: '#1351b4', fontWeight: 600 }}>{info.email}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#15803d', fontWeight: 600 }}>
                <ShieldCheck size={18} color="#16a34a" style={{ flexShrink: 0 }} />
                <span>On-site commissioning across Faridabad, Gurugram, Manesar, Noida &amp; pan-India</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
