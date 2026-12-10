import { CheckCircle2, ShieldCheck, Cpu, Gauge, Wrench, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ENGINEERING_BENCHMARKS = [
  {
    metric: '0 Lines',
    label: 'PLC Program Modification',
    sub: 'Non-Intrusive Edge Tap',
    desc: 'Reads machine status, cycle pulses, and Modbus/RS485 telemetry without altering validated OEM PLC ladder logic or voiding warranty.',
  },
  {
    metric: '< 1 Sec',
    label: 'Stoppage Alert Latency',
    sub: 'Real-Time Shop-Floor Telemetry',
    desc: 'Instant WhatsApp, SMS, and control-room alerts the moment a CNC, lathe, or press stops unexpectedly.',
  },
  {
    metric: '100% Local',
    label: 'Offline Buffering & Failover',
    sub: 'Industrial DIN-Rail Hardware',
    desc: 'Built-in non-volatile flash buffering ensures zero production count loss even when factory Wi-Fi or internet drops.',
  },
  {
    metric: 'End-to-End',
    label: 'Hardware + Cloud Ownership',
    sub: 'Single Engineering Partner',
    desc: 'In-house DIN-rail PCB hardware, embedded firmware, PLC wiring, and custom dashboards delivered from our Faridabad lab.',
  },
];

const PILOT_DELIVERABLES = [
  {
    icon: Cpu,
    tag: 'Step 1 · Pilot Validation',
    title: 'Start with 1–5 Machines Before Plant-Wide Rollout',
    desc: 'We never ask factories to commit blindly. Test our RVM-MDMS DIN-rail datalogger on a pilot line first, verify cycle accuracy against your physical production count, and scale only when you see measurable value.',
  },
  {
    icon: Gauge,
    tag: 'Step 2 · Transparent Architecture',
    title: 'On-Premise LAN or Cloud — You Own Your Data',
    desc: 'Run dashboards completely inside your factory LAN server or securely on the cloud. Export shift-wise OEE, downtime logs, and CSV/Excel reports anytime with zero vendor lock-in.',
  },
  {
    icon: Wrench,
    tag: 'Step 3 · Direct Engineer Support',
    title: 'Built & Supported Directly from Faridabad NCR',
    desc: 'Work directly with the embedded electronics, PLC, and software engineers who designed the hardware — with on-site commissioning across Faridabad, Gurugram, Manesar, Noida, and pan-India remote support.',
  },
];

export default function ProjectResultsAndTestimonials() {
  return (
    <section className="results-testimonials-section" style={{ padding: '86px 0', background: '#ffffff' }}>
      <div className="wrap">
        {/* SECTION 1: ENGINEERING BENCHMARKS */}
        <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 40px' }}>
          <div className="sec-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={15} /> Engineering Standards &amp; Capabilities
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: '#0d2649', marginTop: 8 }}>
            Built for Real Shop-Floor Reliability
          </h2>
          <p style={{ color: '#52637a', fontSize: 17, maxWidth: 680, margin: '12px auto 0' }}>
            No inflated claims — just verifiable industrial hardware design, transparent pilot deployments, and measurable OEE visibility.
          </p>
        </div>

        {/* 4 Engineering Benchmark Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 22,
            marginBottom: 64,
          }}
        >
          {ENGINEERING_BENCHMARKS.map((m, i) => (
            <div key={i} className="metric-card card link">
              <div className="metric-val">{m.metric}</div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-sub">{m.sub}</div>
              <p className="metric-desc">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* SECTION 2: HOW WE WORK WITH FACTORIES & COMMERCIAL SITES */}
        <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 40px' }}>
          <div className="sec-kicker">Low-Risk Commissioning</div>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 38px)', color: '#0d2649', marginTop: 8 }}>
            How We Prove ROI on Your Own Machines
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
          }}
        >
          {PILOT_DELIVERABLES.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="quote-card card link" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: '#eaf2fd', color: '#1351b4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={22} />
                    </div>
                    <span className="quote-tag">{item.tag}</span>
                  </div>
                  <h3 style={{ fontSize: 19, color: '#0d2649', margin: '0 0 12px', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.68, color: '#4a5b73', margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #e7effa', paddingTop: 14, marginTop: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, color: '#1351b4' }}>
                  <CheckCircle2 size={16} color="#16a34a" />
                  <span>Verified during on-site pilot</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div style={{ marginTop: 48, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Link to="/projects" className="btn btn-primary" style={{ padding: '12px 28px', fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span>Try Interactive 3D Demos &amp; Prototypes</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/products" className="btn btn-ghost" style={{ padding: '12px 24px', fontSize: 15, border: '1.5px solid #cbd5e1', color: '#0d2649' }}>
            Explore Hardware Datasheets &amp; OEE Calculator
          </Link>
        </div>
      </div>
    </section>
  );
}
