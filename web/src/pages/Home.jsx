import { toPoint } from '../components/SplitSection';
import { useEffect, useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import Seo from '../components/Seo';
import { useSite } from '../api/SiteContext';
import { useLang } from '../api/Lang';
import { mergeHomeSections } from '../api/homeSections';
import HeroVideo, { parseHeroVideos } from '../components/HeroVideo';
import PageIntro from '../components/PageIntro';
import ClientCard from '../components/ClientCard';
import ProductSolutionsSection from '../components/ProductSolutionsSection';
import WhyChooseSection from '../components/WhyChooseSection';
import ProjectResultsAndTestimonials from '../components/ProjectResultsAndTestimonials';
import FaqSection from '../components/FaqSection';
import DemoRequestModal from '../components/DemoRequestModal';
import { openAuditModal } from '../components/AuditBookingModal';
import { canRun3D } from '../components/heroScene3DSupport';

// Lazy-load HeroScene3D taaki mobile/slow devices par Three.js download hi na ho
const HeroScene3D = lazy(() => import('../components/HeroScene3D'));

const FB_STATS = [
  { value: 'Zero', label: 'PLC program modification' },
  { value: '10+ Brands', label: 'PLC & Modbus protocols' },
  { value: 'In-House', label: 'DIN-rail hardware & software' },
  { value: '24/7', label: 'Offline buffer & live alerts' },
];
const FB_FLOW = [
  { title: 'Process Analysis', summary: 'Identify tasks and design the workflow' },
  { title: 'Development', summary: 'Build automation tools and edge hardware' },
  { title: 'Testing', summary: 'Validate the full workflow end-to-end' },
  { title: 'Deployment', summary: 'Deploy on-site with zero downtime' },
  { title: 'Monitoring', summary: '24/7 performance tracking & alerts' },
  { title: 'Optimization', summary: 'Continuous OEE improvement' },
];
const FB_IND = ['Textile & Fabric', 'Automotive Parts', 'Packaging', 'Cylinders & Gas', 'Electronics', 'Food & Beverage', 'Warehousing', 'Smart Buildings'];

export default function Home() {
  const { content } = useSite();
  const { t } = useLang();
  const heroImg = content?.hero?.image;
  const heroVideos = parseHeroVideos(content?.hero?.videos?.length ? content.hero.videos : content?.hero?.video);
  const ht = content?.heroText || {};

  // Admin -> Settings -> Homepage Headings & Buttons (empty hone par clean default)
  const eyebrowText = ht.eyebrow || t('hero_eyebrow');
  const headline1 = ht.headline1 || t('hero_l1');
  const headline2 = ht.headline2 || t('hero_l2');
  const leadText = ht.lead || t('hero_lead');
  const primaryCtaText = ht.primaryCta || t('hero_cta1');
  const secondaryCtaText = ht.secondaryCta || t('hero_cta2');
  const thirdCtaText = ht.thirdCta || 'Try Live 3D Demos';
  const ctaHeading = ht.ctaHeading || 'Ready to automate?';
  const ctaSubtitle = ht.ctaSubtitle || 'Tell us the process you want to improve. We will propose the right mix of edge hardware, PLC integration, and software — with a clear pilot plan.';

  // Admin -> Settings -> Homepage Sections (Show/Hide aur Order dynamic)
  const sections = mergeHomeSections(content?.homeSections);

  const [use3D, setUse3D] = useState(false);
  useEffect(() => { setUse3D(canRun3D()); }, []);

  const [demoOpen, setDemoOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState('MDMS (Machine Data Monitoring)');

  const [services, setServices] = useState([]);
  const [tech, setTech] = useState([]);
  const [workflow, setWorkflow] = useState([]);
  const [stats, setStats] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    client.get('/services').then((r) => setServices(r.data.items || [])).catch(() => {});
    client.get('/technologies').then((r) => setTech(r.data.items || [])).catch(() => {});
    client.get('/workflow').then((r) => setWorkflow(r.data.items || [])).catch(() => {});
    client.get('/stats').then((r) => setStats(r.data.items || [])).catch(() => {});
    client.get('/industries').then((r) => setIndustries(r.data.items || [])).catch(() => {});
    client.get('/clients').then((r) => setClients(r.data.items || [])).catch(() => {});
  }, []);

  const statList = stats.length ? stats : FB_STATS;
  const flowList = workflow.length ? workflow : FB_FLOW;
  const indList = industries.length ? industries.map((i) => i.title) : FB_IND;

  // Har section ko map me rakha hai taaki Admin ka custom order aur show/hide direct chale
  const sectionMap = {
    stats: (
      <div className="stats-band" key="stats">
        <div className="wrap stats-grid">
          {statList.map((s, i) => (
            <div className="stat-b" key={s._id || i}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    ),
    intro: <PageIntro key="intro" pageKey="home" slot="top" />,
    solutions: <ProductSolutionsSection key="solutions" />,
    services: services.length > 0 ? (
      <section key="services">
        <div className="wrap">
          <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 46px' }}>
            <div className="sec-kicker">What we do</div>
            <h2>Three ways we put automation to work</h2>
            <p style={{ maxWidth: 640, margin: '12px auto 0' }}>From a single machine to a whole plant to commercial buildings — automation engineered for reliability.</p>
          </div>
          <div className="grid-3">
            {services.map((s, i) => (
              <Link className="card link card-dynamic hover-blue" to={`/services/${s.slug}`} key={s._id || i}>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="card-ico card-icon-wrap">{iconFor(s.icon)}</div>
                <h3>{s.title}</h3><p>{s.summary}</p>
                {s.features?.length > 0 && <ul className="tick">{s.features.map((f, k) => <li key={k}>{toPoint(f).text}</li>)}</ul>}
                <span className="card-link card-action-link">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ) : null,
    workflow: (
      <section className="soft" id="workflow" key="workflow">
        <div className="wrap">
          <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 46px' }}>
            <div className="sec-kicker">How we work</div>
            <h2>Our Workflow</h2>
            <p style={{ maxWidth: 640, margin: '12px auto 0' }}>A clear, step-by-step path from your process to a running, optimised automation. Click a step for details.</p>
          </div>
          <div className="flow">
            {flowList.map((w, i) => {
              const stepSlug = w.slug || w.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <Link className="flow-step link" to={`/workflow/${stepSlug}`} key={w._id || i}>
                  <div className="flow-node">{i + 1}</div>
                  <h3>{w.title}</h3>
                  <p>{w.summary}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    ),
    technologies: tech.length > 0 ? (
      <section className="dark" key="technologies">
        <div className="wrap">
          <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 46px' }}>
            <div className="sec-kicker">Our core</div>
            <h2 style={{ color: '#fff' }}>Robotics, vision and intelligence</h2>
            <p style={{ color: '#b6c6de', maxWidth: 640, margin: '12px auto 0' }}>Every solution draws on the same three strengths — so a machine can see, decide and act on its own.</p>
          </div>
          <div className="grid-3">
            {tech.map((item, i) => (
              <Link className="cap link card-dynamic hover-blue" to={`/technologies/${item.slug}`} key={item._id || i}>
                <div className="cap-ico card-icon-wrap">{iconFor(item.icon)}</div>
                <h3>{item.title}</h3><p>{item.summary}</p>
                <span className="card-link card-action-link">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ) : null,
    whyChoose: <WhyChooseSection key="whyChoose" />,
    clients: clients.length > 0 ? (
      <section key="clients">
        <div className="wrap">
          <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 36px' }}>
            <div className="sec-kicker">Deployments</div>
            <h2>Companies we work with</h2>
            <p>Click a company to watch the project video and read what we built together.</p>
          </div>
          <div className="clients">
            {clients.map((c) => <ClientCard client={c} key={c._id} />)}
          </div>
          <div className="clients-more"><Link to="/clients" className="card-link">All companies →</Link></div>
        </div>
      </section>
    ) : null,
    benchmarks: <ProjectResultsAndTestimonials key="benchmarks" />,
    industries: (
      <section className="soft" key="industries">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">Where we work</div>
            <h2>Industries we automate</h2>
          </div>
          <div className="ind-grid">
            {indList.map((ind) => (
              <div className="ind" key={ind}><span className="dot"></span>{ind}</div>
            ))}
          </div>
        </div>
      </section>
    ),
    faq: <FaqSection key="faq" />,
    auditBanner: (
      <section style={{ padding: '64px 0 28px' }} key="auditBanner">
        <div className="wrap">
          <div className="audit-banner-3d">
            <div style={{ position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(14, 165, 233, 0.25)', border: '1px solid #38bdf8', color: '#e0f2fe', padding: '6px 16px', borderRadius: 20, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 18, boxShadow: '0 6px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.35)' }}>
              <span style={{ color: '#38bdf8', textShadow: '0 0 8px #38bdf8' }}>●</span> On-Site &amp; Online Technical Assessment
            </div>
            <div className="audit-banner-grid">
              <div style={{ transformStyle: 'preserve-3d' }}>
                <h2 style={{ color: '#ffffff', fontSize: 'clamp(24px, 3.2vw, 34px)', margin: '0 0 14px', lineHeight: 1.22, fontWeight: 800, textShadow: '0 4px 18px rgba(0, 0, 0, 0.45)' }}>
                  Book an Automation &amp; Technical Audit for Your Company
                </h2>
                <p style={{ color: '#f1f5f9', fontSize: 16, lineHeight: 1.68, margin: '0 0 28px', maxWidth: 620, fontWeight: 400 }}>
                  Want to reduce machine downtime, digitize PLC production logs, or automate commercial parking? Our engineering team inspects your site and delivers a clear pilot architecture and ROI roadmap.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                  <button
                    type="button"
                    onClick={() => openAuditModal('Factory / Plant Automation & OEE Audit (MDMS & PLC)')}
                    className="btn-3d-orange"
                  >
                    Schedule Company Audit →
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuditModal('Smart Parking ANPR & Facility Audit')}
                    className="btn-3d-cyan"
                  >
                    Smart Parking Site Audit →
                  </button>
                </div>
              </div>
              <div style={{ display: 'grid', gap: 16, transformStyle: 'preserve-3d' }}>
                {[
                  { step: '01', title: 'Plant & Workflow Inspection', desc: 'On-site visit or virtual walkthrough of your machines, sensors, PLCs, or parking lanes.' },
                  { step: '02', title: 'Gap & OEE Loss Analysis', desc: 'Identify hidden downtime, cycle-time losses, rejection causes, and telemetry gaps.' },
                  { step: '03', title: 'Custom Pilot & ROI Report', desc: 'Receive a practical implementation architecture, hardware/software BOM, and pilot plan.' },
                ].map((item) => (
                  <div key={item.step} className="audit-step-3d" onClick={() => openAuditModal()}>
                    <span className="audit-step-num">{item.step}</span>
                    <div className="audit-step-body">
                      <h4 style={{ color: '#ffffff', margin: '0 0 5px', fontSize: 16.5, fontWeight: 700, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>{item.title}</h4>
                      <p style={{ color: '#e2e8f0', margin: 0, fontSize: 14, lineHeight: 1.55 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
    cta: (
      <section key="cta">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{ctaHeading}</h2>
              <p>{ctaSubtitle}</p>
            </div>
            <div className="cta-actions">
              <button
                type="button"
                onClick={() => openAuditModal()}
                className="btn btn-3d-cyan"
              >
                Book Company Audit
              </button>
              <button
                type="button"
                onClick={() => { setDemoProduct('MDMS (Machine Data Monitoring)'); setDemoOpen(true); }}
                className="btn btn-primary"
                style={{ cursor: 'pointer', border: 'none' }}
              >
                {primaryCtaText}
              </button>
              <Link to="/contact" className="btn btn-ghost">Get a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    ),
  };

  return (
    <>
      <Seo path="/" />
      {/* HERO */}
      <section className="hero" id="hero">
        {heroImg
          ? <div className="hero-video on" aria-hidden="true"><img src={heroImg} alt="" /></div>
          : <HeroVideo sources={heroVideos} />}
        {use3D && (
          <Suspense fallback={null}>
            <HeroScene3D />
          </Suspense>
        )}
        <div className="wrap hero-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(13, 38, 73, 0.72)', border: '1px solid rgba(244, 123, 32, 0.75)', padding: '7px 18px', borderRadius: 30, fontSize: 13.5, fontWeight: 600, color: '#ffd5ad', marginBottom: 18, backdropFilter: 'blur(10px)', boxShadow: '0 8px 24px rgba(0,0,0,0.35)' }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#f47b20', boxShadow: '0 0 10px #f47b20' }}></span>
            <span>{eyebrowText}</span>
          </div>
          <h1>{headline1}<br /><span className="t2">{headline2}</span></h1>
          <p className="lead" style={{ maxWidth: '64ch' }}>{leadText}</p>
          <div className="hero-cta">
            <button
              type="button"
              onClick={() => { setDemoProduct('MDMS (Machine Data Monitoring)'); setDemoOpen(true); }}
              className="btn btn-primary"
              style={{ cursor: 'pointer', border: 'none' }}
            >
              {primaryCtaText}
            </button>
            <a href="#solutions" className="btn btn-3d-cyan">{secondaryCtaText}</a>
            <Link to="/projects" className="btn btn-ghost">{thirdCtaText}</Link>
          </div>
          <div className="hero-pills">
            <div className="hero-pill"><b>MDMS &amp; Datalogger</b> — Live OEE &amp; PLC telemetry</div>
            <div className="hero-pill"><b>AI Smart Parking</b> — ANPR cameras &amp; UPI billing</div>
            <div className="hero-pill"><b>Zero PLC Rewiring</b> — Opto-isolated DIN-rail edge</div>
          </div>
        </div>
      </section>

      {/* Admin-configured dynamic homepage sections (order + show/hide) */}
      {sections.filter((s) => s.visible).map((s) => sectionMap[s.id] || null)}

      <DemoRequestModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        initialProduct={demoProduct}
      />
    </>
  );
}

function iconFor(key) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (key) {
    case 'process': return <svg viewBox="0 0 24 24" {...p}><path d="M4 7h16M4 12h16M4 17h10" /><circle cx="18" cy="17" r="2.2" /></svg>;
    case 'home': return <svg viewBox="0 0 24 24" {...p}><path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" /><path d="M9 21v-6h6v6" /></svg>;
    case 'industry': return <svg viewBox="0 0 24 24" {...p}><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M8 9V6a4 4 0 0 1 8 0v3" /></svg>;
    case 'robot': return <svg viewBox="0 0 24 24" {...p}><rect x="7" y="10" width="10" height="8" rx="1.5" /><path d="M12 10V6M9 6h6M5 18h14" /></svg>;
    case 'vision': return <svg viewBox="0 0 24 24" {...p}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case 'ai': return <svg viewBox="0 0 24 24" {...p}><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 4 3 3 0 0 0 5 1M15 3a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 4 3 3 0 0 1-5 1V3" /></svg>;
    default: return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="8" /></svg>;
  }
}
export { iconFor };
