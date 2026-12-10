import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import client from '../api/client';
import { useSite } from '../api/SiteContext';
import { PageHero } from './_hero.jsx';
import Seo from '../components/Seo';

// Helper: YouTube URL ko safe embed URL me convert karta hai
function ytEmbed(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

// Category-wise defaults (sirf tab use hote hain jab Admin me custom problem/solution/protocols khali hon)
const CATEGORY_CONTEXT = {
  MDMS: {
    problem: 'Manual shift registers and end-of-day Excel sheets miss micro-stoppages, slow cycle times, and delayed breakdown escalations — leaving plant heads blind to real OEE losses.',
    solution: 'RvmAiTech MDMS pairs our non-intrusive DIN-rail Edge Datalogger with real-time dashboards to capture spindle pulses, PLC fault codes, and shift OEE automatically without modifying existing PLC programs.',
    protocols: ['Siemens (S7-1200/1500/300)', 'Mitsubishi (FX/Q Series)', 'Delta (DVP/AS)', 'Omron', 'Allen-Bradley', 'Modbus RTU (RS485)', 'Modbus TCP/IP', 'OPC-UA', '24V Opto-Isolated DI/DO'],
    benefits: ['Live Availability, Performance & Quality (OEE) per machine & shift', 'Instant WhatsApp/SMS stoppage alerts within seconds of breakdown', 'Zero PLC code changes — protects machine OEM warranty', 'Local flash buffering ensures zero count loss during Wi-Fi/LAN outages'],
  },
  Datalogger: {
    problem: 'Legacy CNCs, lathes, presses, and energy meters operate as isolated islands with incompatible voltages and protocols, making centralized shop-floor monitoring difficult.',
    solution: 'Our industrial DIN-rail Edge Datalogger (RVM-MDMS-ESP32-POE-8DI-8DO) bridges legacy dry-contact signals, 4–20mA sensors, and RS485/Modbus PLCs straight to your local server or cloud.',
    protocols: ['Dual Isolated RS485', 'Modbus RTU / TCP', 'CAN 2.0B', 'Ethernet RJ45 (IEEE 802.3af PoE)', 'Wi-Fi / BLE', '8x Opto-Isolated Digital Inputs', '8x Relay Outputs', '7–36V DC Wide Input'],
    benefits: ['Installs inside existing electrical panels on standard 35mm DIN rails', '15kV ESD & optocoupler isolation protects upstream PLCs', 'Works with both modern PLCs and older relay-logic machines', 'Direct manufacturer firmware customization & technical support'],
  },
  'Smart Parking': {
    problem: 'Manual barrier tickets create long entry/exit queues, cash leakage, unaccounted slots, and poor visibility across car, bike, and EV parking zones.',
    solution: 'RvmAiTech AI Smart Parking combines ANPR license plate cameras, loop-triggered automated boom barriers, guard-room live slot maps, and transparent UPI duration billing.',
    protocols: ['IP ANPR Cameras (RTSP/ONVIF)', 'Indian HSRP OCR Engine', 'RS485 / Relay Boom Barrier Control', 'Inductive Loop & Ultrasonic Sensors', 'Fastag / RFID Readers', 'UPI QR & Digital Receipt Gateway'],
    benefits: ['Touchless entry & exit with automatic plate logging and timestamps', 'Separate tracking for Car, Two-Wheeler, EV, and Reserved bays', 'Eliminates manual cash pilferage with automated duration billing', 'Supports local on-premise guard-room server for full data privacy'],
  },
  'Smart Home Automation': {
    problem: 'Conventional home wiring offers no remote monitoring, scene scheduling, or appliance energy visibility, while cheap cloud-only gadgets stop working when Wi-Fi drops.',
    solution: 'Our 8-channel DIN-rail hubs (RVM-HA-ESP32-8DI-8RO) and behind-switchboard retrofit modules keep physical wall switches fully functional while adding offline-first mobile, schedule, and voice control.',
    protocols: ['Local LAN / Wi-Fi (Offline First)', 'Ethernet RJ45', 'RS485 / Modbus', '8x 10A Heavy-Duty Relays', '8x Manual Switch Feedback Inputs', 'Alexa & Google Assistant'],
    benefits: ['Zero wall-breaking retrofit option or clean DB-panel DIN-rail mounting', 'Physical wall switches keep working even without internet', 'Automated schedules for ACs, geysers, lights, curtains, and water pumps', 'Real-time power & load monitoring for lower electricity bills'],
  },
};

export default function ProductDetail() {
  const { slug } = useParams();
  const { content } = useSite();
  const [p, setP] = useState(null);
  const [err, setErr] = useState('');

  // WhatsApp link Admin Settings -> Contact/Social se dynamic aata hai
  const rawWa = content?.social?.whatsapp || content?.contact?.phone || '';
  const cleanWa = String(rawWa).replace(/[^0-9]/g, '');
  const waNumber = cleanWa.length === 10 ? `91${cleanWa}` : cleanWa;

  useEffect(() => {
    client.get(`/products/${slug}`).then((r) => setP(r.data.item)).catch((e) => setErr(e?.response?.data?.message || 'Product not found'));
  }, [slug]);

  if (err) return (
    <section><div className="wrap"><p className="muted">{err}</p><Link to="/products" className="card-link">← Back to products</Link></div></section>
  );
  if (!p) return <section><div className="wrap"><p className="muted">Loading product details…</p></div></section>;

  const normalizedCat = p.category === 'Home Automation' ? 'Smart Home Automation' : p.category;
  const ctx = CATEGORY_CONTEXT[normalizedCat] || null;
  const isComingSoon = Boolean(p.comingSoon) || /hotel/i.test(`${p.category || ''} ${p.name || ''}`);

  const problemText = p.problem || ctx?.problem || '';
  const solutionText = p.solution || ctx?.solution || '';
  const protocolList = Array.isArray(p.protocols) && p.protocols.length > 0 ? p.protocols : (ctx?.protocols || []);
  const gallery = Array.isArray(p.photos) ? p.photos.filter(Boolean) : [];
  const embedVideo = p.videoUrl ? ytEmbed(p.videoUrl) : null;
  const directVideo = p.video || (!embedVideo && p.videoUrl ? p.videoUrl : '');

  const waHref = rawWa
    ? (String(rawWa).startsWith('http')
      ? rawWa
      : `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hello RvmAiTech, I want a demo & quotation for ${p.name}.`)}`)
    : '/contact';

  return (
    <>
      <Seo
        title={`${p.name} (${p.category})`}
        description={p.summary || `${p.name} industrial automation product by RvmAiTech.`}
        image={p.image || undefined}
        path={`/products/${slug}`}
      />
      <PageHero media={p} kicker={p.category} title={p.name} sub={p.summary} />
      <section>
        <div className="wrap">
          <div className="pd-crumb"><Link to="/products">Products</Link> <span>/</span> <b>{p.name}</b></div>

          {isComingSoon && (
            <div style={{ background: '#fff7ed', border: '1.5px solid #fdba74', color: '#9a3412', borderRadius: 12, padding: '14px 18px', marginBottom: 22, fontSize: 14.5, fontWeight: 600 }}>
              🚧 <b>Coming Soon (In Active Development):</b> This product is currently under development. Contact us to join the early-access pilot.
            </div>
          )}

          {p.image && <img className="pd-cover" src={p.image} alt={p.name} loading="lazy" />}
          {p.positioning && <div className="pd-tagline">“{p.positioning}”</div>}

          {/* Problem & Solution Cards (Admin DB priority -> Category fallback) */}
          {(problemText || solutionText) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20, margin: '28px 0' }}>
              {problemText && (
                <div style={{ background: '#fff5f5', border: '1px solid #fecaca', borderRadius: 12, padding: '20px 22px' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#b91c1c', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                    The Operational Problem
                  </div>
                  <p style={{ margin: 0, color: '#374151', fontSize: 15, lineHeight: 1.65 }}>{problemText}</p>
                </div>
              )}
              {solutionText && (
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: '20px 22px' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                    The RvmAiTech Solution
                  </div>
                  <p style={{ margin: 0, color: '#374151', fontSize: 15, lineHeight: 1.65 }}>{solutionText}</p>
                </div>
              )}
            </div>
          )}

          {/* Working Demo Video (Uploaded .mp4/.webm ya YouTube link from Admin) */}
          {(embedVideo || directVideo) && (
            <div className="pd-block" style={{ marginTop: 28 }}>
              <h3>Working Demo Video</h3>
              <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #d4e3f8', background: '#071526', marginTop: 12 }}>
                {embedVideo ? (
                  <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                    <iframe
                      src={embedVideo}
                      title={`${p.name} Demo Video`}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video
                    src={directVideo}
                    controls
                    playsInline
                    preload="metadata"
                    poster={p.image || undefined}
                    style={{ width: '100%', maxHeight: 520, display: 'block' }}
                  />
                )}
              </div>
            </div>
          )}

          {/* Real Product & Dashboard Photos Gallery */}
          {gallery.length > 0 && (
            <div className="pd-block" style={{ marginTop: 28 }}>
              <h3>Product &amp; Dashboard Photos</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginTop: 12 }}>
                {gallery.map((url, idx) => (
                  <a key={idx} href={url} target="_blank" rel="noreferrer" style={{ display: 'block', borderRadius: 12, overflow: 'hidden', border: '1px solid #d4e3f8' }}>
                    <img src={url} alt={`${p.name} view ${idx + 1}`} loading="lazy" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
                  </a>
                ))}
              </div>
            </div>
          )}

          {p.purpose && (
            <div className="pd-block">
              <h3>Purpose &amp; Application</h3>
              <p className="muted">{p.purpose}</p>
            </div>
          )}

          {p.specs?.length > 0 && (
            <div className="pd-specs">
              {p.specs.map((s, i) => (
                <div className="pd-spec" key={i}><span>{s.label}</span><b>{s.value}</b></div>
              ))}
            </div>
          )}

          {/* Supported PLC Brands & Protocols */}
          {protocolList.length > 0 && (
            <div className="pd-block" style={{ marginTop: 28 }}>
              <h3>Supported PLC Brands, Interfaces &amp; Protocols</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {protocolList.map((proto) => (
                  <span key={proto} style={{ background: '#eaf2fd', color: '#1351b4', border: '1px solid #c7dcfb', padding: '6px 12px', borderRadius: 8, fontSize: 13.5, fontWeight: 600 }}>
                    {proto}
                  </span>
                ))}
              </div>
            </div>
          )}

          {p.features?.length > 0 && (
            <div className="pd-block">
              <h3>Features{p.buildsOn ? ` (includes all ${p.buildsOn} features, plus:)` : ''}</h3>
              <div className="pd-feat">
                {p.features.map((f, i) => (
                  <div className="pd-feat-item" key={i}><span className="pd-check">✓</span>{f}</div>
                ))}
              </div>
            </div>
          )}

          {ctx?.benefits?.length > 0 && (
            <div className="pd-block" style={{ marginTop: 28 }}>
              <h3>Key Business Benefits</h3>
              <div className="pd-feat">
                {ctx.benefits.map((b, i) => (
                  <div className="pd-feat-item" key={i}><span className="pd-check">✓</span>{b}</div>
                ))}
              </div>
            </div>
          )}

          <div className="pd-pricing-box" style={{ background: '#f5f9ff', border: '1px solid #c7dcfb', borderRadius: 12, padding: '24px 28px', marginTop: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h4 style={{ margin: 0, color: '#0d2649', fontSize: 18 }}>Commercial Quotation &amp; Pilot Scoping</h4>
                <p style={{ margin: '6px 0 0', color: '#52637a', fontSize: 14 }}>
                  Pricing is tailored to your machine count, PLC protocols, sensor I/O, and on-premise vs. cloud setup. Includes engineering commissioning and support.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-primary">
                  Request Quotation
                </Link>
                {waHref.startsWith('http') ? (
                  <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ border: '1px solid #16a34a', color: '#15803d' }}>
                    WhatsApp Engineer
                  </a>
                ) : (
                  <Link to="/contact" className="btn btn-ghost" style={{ border: '1px solid #1351b4', color: '#1351b4' }}>
                    Book Demo
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="pd-cta">
            <Link to={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-primary">Book a Demo for {p.name}</Link>
            <Link to={`/products?category=${encodeURIComponent(p.category)}`} className="btn" style={{ border: '2px solid var(--line)', color: 'var(--navy)' }}>All {p.category} products</Link>
          </div>
        </div>
      </section>
    </>
  );
}
