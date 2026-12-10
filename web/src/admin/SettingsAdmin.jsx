import { useEffect, useState } from 'react';
import client from '../api/client';
import { DEFAULT_HOME_SECTIONS, mergeHomeSections } from '../api/homeSections';

/**
 * Admin Settings Page (Hinglish guide):
 * Yahan se poori website ki central settings control hoti hain:
 * - Logo, Contact (Phone, WhatsApp, Email, Address)
 * - Homepage Hero Headings, Description aur Button Text
 * - Homepage Sections Show/Hide aur Order (Up/Down)
 * - SEO Title, Description, Share Image (og:image) aur Google Search Console Verification Code
 * - Hero Image/Videos, Google Analytics, Social Links
 */
export default function SettingsAdmin() {
  const [social, setSocial] = useState({ linkedin: '', whatsapp: '', instagram: '', facebook: '', youtube: '', twitter: '' });
  const [contact, setContact] = useState({ email: '', phone: '', address: '', tagline: '' });
  const [logo, setLogo] = useState('');
  const [hero, setHero] = useState({ image: '', video: '', videos: [] });
  const [heroText, setHeroText] = useState({
    eyebrow: '',
    headline1: '',
    headline2: '',
    lead: '',
    primaryCta: '',
    secondaryCta: '',
    thirdCta: '',
    ctaHeading: '',
    ctaSubtitle: '',
  });
  const [seo, setSeo] = useState({
    title: '',
    description: '',
    ogImage: '',
    googleVerification: '',
  });
  const [homeSections, setHomeSections] = useState(DEFAULT_HOME_SECTIONS);
  const [vidBusy, setVidBusy] = useState(false);
  const [ga, setGa] = useState('');
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    client.get('/site').then((r) => {
      const c = r.data.content || {};
      if (c.social) setSocial((s) => ({ ...s, ...c.social }));
      if (c.contact) setContact((s) => ({ ...s, ...c.contact }));
      if (c.logo) setLogo(c.logo);
      if (c.hero) setHero((s) => ({ ...s, ...c.hero, videos: Array.isArray(c.hero.videos) ? c.hero.videos : [] }));
      if (c.heroText) setHeroText((s) => ({ ...s, ...c.heroText }));
      if (c.seo) setSeo((s) => ({ ...s, ...c.seo }));
      if (c.homeSections) setHomeSections(mergeHomeSections(c.homeSections));
      if (c.ga) setGa(c.ga);
    }).finally(() => setLoading(false));
  }, []);

  // Image upload helper — backend /api/upload (Supabase Storage ya local fallback) use karta hai
  async function uploadTo(setter, key, file) {
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    try {
      const r = await client.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setter((s) => (key ? { ...s, [key]: r.data.url } : r.data.url));
    } catch (e) {
      alert(e?.response?.data?.message || 'Upload failed');
    }
  }

  async function uploadLogo(file) { uploadTo(setLogo, null, file); }

  async function uploadHeroVideo(file) {
    if (!file) return;
    if (!/\.(mp4|webm)$/i.test(file.name)) return alert('Sirf .mp4 ya .webm video upload karo');
    if (file.size > 60 * 1024 * 1024) return alert('Video 60 MB se chhoti honi chahiye (best: 2–5 MB, 848–1280px wide)');
    setVidBusy(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const r = await client.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setHero((h) => ({ ...h, videos: [...(h.videos || []), r.data.url] }));
    } catch (e) {
      alert(e?.response?.data?.message || 'Upload failed');
    } finally {
      setVidBusy(false);
    }
  }

  function moveVideo(i, d) {
    setHero((h) => {
      const v = [...h.videos];
      const j = i + d;
      if (j < 0 || j >= v.length) return h;
      [v[i], v[j]] = [v[j], v[i]];
      return { ...h, videos: v };
    });
  }
  function removeVideo(i) { setHero((h) => ({ ...h, videos: h.videos.filter((_, k) => k !== i) })); }

  // Homepage section ko upar/neeche move aur show/hide karne ke helpers
  function moveSection(i, d) {
    setHomeSections((prev) => {
      const next = [...prev];
      const j = i + d;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }
  function toggleSection(id) {
    setHomeSections((prev) => prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)));
  }

  async function save() {
    setMsg('');
    try {
      // Sabhi settings server par authenticated PUT /api/site se save hoti hain
      await Promise.all([
        client.put('/site', { key: 'social', value: social }),
        client.put('/site', { key: 'contact', value: contact }),
        client.put('/site', { key: 'logo', value: logo }),
        client.put('/site', { key: 'hero', value: hero }),
        client.put('/site', { key: 'heroText', value: heroText }),
        client.put('/site', { key: 'seo', value: seo }),
        client.put('/site', { key: 'homeSections', value: homeSections }),
        client.put('/site', { key: 'ga', value: ga }),
      ]);
      setMsg('All settings saved — refresh the site to see live changes.');
    } catch (e) {
      alert(e?.response?.data?.message || 'Save failed');
    }
  }

  if (loading) return <p className="muted">Loading…</p>;

  return (
    <div>
      <div className="adm-head"><h2>Site Settings &amp; CMS Controls</h2><button className="btn btn-primary" onClick={save}>Save All Settings</button></div>
      {msg && <div className="ok-banner">{msg}</div>}

      <div style={{ maxWidth: 720 }}>
        {/* 1. LOGO */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 10 }}>1. Brand Logo</h3>
        <div className="adm-img" style={{ marginBottom: 20 }}>
          {logo && <img src={logo} alt="Site Logo" style={{ width: 140, height: 60, objectFit: 'contain' }} />}
          <input type="file" accept="image/*" onChange={(e) => uploadLogo(e.target.files[0])} />
          {logo && <button type="button" className="adm-ic danger" onClick={() => setLogo('')}>Remove (use default)</button>}
        </div>

        {/* 2. CONTACT & WHATSAPP */}
        <h3 className="rep-title" style={{ color: 'var(--navy)' }}>2. Contact Details (Phone, WhatsApp, Email, Address)</h3>
        <label className="adm-field"><span>Business Email</span><input value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="rvmaitech2026@gmail.com" /></label>
        <label className="adm-field"><span>Phone Number</span><input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+91 70520 50656" /></label>
        <label className="adm-field"><span>WhatsApp Number (or wa.me link)</span><input value={social.whatsapp || ''} onChange={(e) => setSocial({ ...social, whatsapp: e.target.value })} placeholder="917052050656" /></label>
        <label className="adm-field"><span>Office Address</span><input value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} placeholder="Sharmik Vihar, Sector 31, Faridabad, Haryana — 121003" /></label>
        <label className="adm-field"><span>Footer / Brand Tagline</span><input value={contact.tagline} onChange={(e) => setContact({ ...contact, tagline: e.target.value })} placeholder="Industrial Machine Monitoring (MDMS), PLC Integration & AI Smart Parking" /></label>

        {/* 3. HOMEPAGE HEADINGS, DESCRIPTIONS & BUTTON TEXT */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 24 }}>3. Homepage Headings, Descriptions &amp; Buttons</h3>
        <p className="muted" style={{ fontSize: 12.5, marginTop: 0 }}>Koi field khaali chhodne par default English text use hoga. Bharne par turant Homepage update ho jayega.</p>
        <label className="adm-field"><span>Top Eyebrow Badge</span><input value={heroText.eyebrow} onChange={(e) => setHeroText({ ...heroText, eyebrow: e.target.value })} placeholder="Industrial Automation & AI Systems · Faridabad, India" /></label>
        <label className="adm-field"><span>Main Headline — Line 1</span><input value={heroText.headline1} onChange={(e) => setHeroText({ ...heroText, headline1: e.target.value })} placeholder="Machine Monitoring (MDMS)," /></label>
        <label className="adm-field"><span>Main Headline — Line 2 (Highlight)</span><input value={heroText.headline2} onChange={(e) => setHeroText({ ...heroText, headline2: e.target.value })} placeholder="PLC Integration & Smart Parking." /></label>
        <label className="adm-field"><span>Hero Subtitle / Description</span><textarea rows="3" value={heroText.lead} onChange={(e) => setHeroText({ ...heroText, lead: e.target.value })} placeholder="Non-intrusive edge dataloggers, real-time factory OEE & PLC telemetry..." /></label>
        <label className="adm-field"><span>Primary Button Text</span><input value={heroText.primaryCta} onChange={(e) => setHeroText({ ...heroText, primaryCta: e.target.value })} placeholder="Book a Free Demo" /></label>
        <label className="adm-field"><span>Secondary Button Text</span><input value={heroText.secondaryCta} onChange={(e) => setHeroText({ ...heroText, secondaryCta: e.target.value })} placeholder="Explore Core Products" /></label>
        <label className="adm-field"><span>Third Button Text</span><input value={heroText.thirdCta} onChange={(e) => setHeroText({ ...heroText, thirdCta: e.target.value })} placeholder="Try Live 3D Demos" /></label>
        <label className="adm-field"><span>Bottom CTA Heading</span><input value={heroText.ctaHeading} onChange={(e) => setHeroText({ ...heroText, ctaHeading: e.target.value })} placeholder="Ready to automate?" /></label>
        <label className="adm-field"><span>Bottom CTA Description</span><textarea rows="2" value={heroText.ctaSubtitle} onChange={(e) => setHeroText({ ...heroText, ctaSubtitle: e.target.value })} placeholder="Tell us your factory or parking requirement..." /></label>

        {/* 4. HOMEPAGE SECTIONS SHOW / HIDE & ORDER */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 24 }}>4. Homepage Sections (Show / Hide &amp; Order)</h3>
        <p className="muted" style={{ fontSize: 12.5, marginTop: 0 }}>Yahan se kisi bhi homepage section ko chhupa (Hide) ya upar-neeche reorder kar sakte hain.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
          {homeSections.map((sec, idx) => (
            <div
              key={sec.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 10,
                background: sec.visible ? '#f8fbff' : '#f1f5f9',
                border: '1px solid #d4e3f8',
                opacity: sec.visible ? 1 : 0.65,
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', flex: 1, margin: 0 }}>
                <input type="checkbox" checked={sec.visible} onChange={() => toggleSection(sec.id)} />
                <span style={{ fontWeight: 600, fontSize: 14, color: '#0d2649' }}>{idx + 1}. {sec.label}</span>
              </label>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="adm-ic" onClick={() => moveSection(idx, -1)} disabled={idx === 0} title="Move Up">↑</button>
                <button type="button" className="adm-ic" onClick={() => moveSection(idx, 1)} disabled={idx === homeSections.length - 1} title="Move Down">↓</button>
              </div>
            </div>
          ))}
        </div>

        {/* 5. SEO, SHARE IMAGE & GOOGLE VERIFICATION */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 24 }}>5. SEO, Social Share Preview &amp; Google Verification</h3>
        <label className="adm-field"><span>Default SEO Title</span><input value={seo.title} onChange={(e) => setSeo({ ...seo, title: e.target.value })} placeholder="RvmAiTech — Machine Monitoring (MDMS), PLC Integration & AI Smart Parking" /></label>
        <label className="adm-field"><span>Default SEO Description</span><textarea rows="2" value={seo.description} onChange={(e) => setSeo({ ...seo, description: e.target.value })} placeholder="Industrial machine monitoring (MDMS), PLC edge dataloggers, and AI Smart Parking engineered in Faridabad." /></label>
        <label className="adm-field">
          <span>Google Search Console Verification Code (khaali rakhne par tag nahi dikhega)</span>
          <input
            value={seo.googleVerification}
            onChange={(e) => setSeo({ ...seo, googleVerification: e.target.value })}
            placeholder="e.g. yW8aaqjATLJjaWFxXV_uW8TUQxQvRYN4UwDLLu7f0vY"
          />
        </label>
        <div style={{ marginBottom: 16 }}>
          <span style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>Share Preview Image (og:image — WhatsApp / LinkedIn, 1200×630)</span>
          <div className="adm-img">
            {seo.ogImage && <img src={seo.ogImage} alt="OG Share Preview" style={{ width: 160, height: 84, objectFit: 'cover', borderRadius: 6 }} />}
            <input type="file" accept="image/*" onChange={(e) => uploadTo(setSeo, 'ogImage', e.target.files[0])} />
            {seo.ogImage && <button type="button" className="adm-ic danger" onClick={() => setSeo({ ...seo, ogImage: '' })}>Remove (use default)</button>}
          </div>
        </div>

        {/* 6. HOMEPAGE HERO BANNER / VIDEOS */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 24 }}>6. Homepage Hero Image &amp; Demo Videos</h3>
        <div className="adm-img" style={{ marginBottom: 8 }}>
          {hero.image && <img src={hero.image} alt="Hero Banner" style={{ width: 120, height: 70, objectFit: 'cover' }} />}
          <input type="file" accept="image/*" onChange={(e) => uploadTo(setHero, 'image', e.target.files[0])} />
          {hero.image && <button type="button" className="adm-ic danger" onClick={() => setHero({ ...hero, image: '' })}>Remove (use video)</button>}
        </div>
        <p className="muted" style={{ fontSize: 12.5, marginTop: 0 }}>Agar hero image set hai toh homepage pe image dikhegi, video nahi — video ke liye image Remove karo.</p>

        <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>Hero background videos (loop me chalti hain — .mp4 / .webm, max 60 MB, best: 2–5 MB muted):</p>
        {(hero.videos || []).length > 0 && (
          <div className="vid-list">
            {hero.videos.map((u, i) => (
              <div className="vid-row" key={u + i}>
                <video src={u} muted playsInline preload="metadata" width="160" height="90" />
                <div className="vid-meta">
                  <b>Clip {i + 1}</b>
                  <span title={u}>{decodeURIComponent(u.split('/').pop())}</span>
                </div>
                <div className="vid-actions">
                  <button type="button" className="adm-ic" onClick={() => moveVideo(i, -1)} disabled={i === 0}>↑</button>
                  <button type="button" className="adm-ic" onClick={() => moveVideo(i, 1)} disabled={i === hero.videos.length - 1}>↓</button>
                  <button type="button" className="adm-ic danger" onClick={() => removeVideo(i)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="adm-img" style={{ marginBottom: 8 }}>
          <input type="file" accept="video/mp4,video/webm,.mp4,.webm" disabled={vidBusy} onChange={(e) => { uploadHeroVideo(e.target.files[0]); e.target.value = ''; }} />
          {vidBusy && <span className="muted">Uploading…</span>}
          {(hero.videos || []).length > 0 && <button type="button" className="adm-ic danger" onClick={() => setHero({ ...hero, videos: [] })}>Reset to built-in clips</button>}
        </div>
        <label className="adm-field"><span>External video URLs (optional — direct .mp4/.webm links, comma-separated)</span><input value={hero.video || ''} onChange={(e) => setHero({ ...hero, video: e.target.value })} /></label>

        {/* 7. ANALYTICS & SOCIAL LINKS */}
        <h3 className="rep-title" style={{ color: 'var(--navy)', marginTop: 24 }}>7. Google Analytics &amp; Social Links</h3>
        <label className="adm-field"><span>Google Analytics Measurement ID (G-XXXXXXX)</span><input value={ga} onChange={(e) => setGa(e.target.value)} placeholder="G-XXXXXXXXXX" /></label>
        {['linkedin', 'instagram', 'facebook', 'youtube', 'twitter'].map((k) => (
          <label className="adm-field" key={k}><span>{k} URL</span>
            <input value={social[k] || ''} onChange={(e) => setSocial({ ...social, [k]: e.target.value })} /></label>
        ))}

        <div style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={save}>Save All Settings</button>
        </div>
      </div>
    </div>
  );
}
