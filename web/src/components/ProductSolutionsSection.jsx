import { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, Cpu, Home as HomeIcon, Car, GraduationCap, Hotel,
  CheckCircle2, ArrowRight, Zap, Database, BarChart3, Wrench, Clock,
} from 'lucide-react';

const InteractiveProduct3D = lazy(() => import('./InteractiveProduct3D'));

export default function ProductSolutionsSection() {
  const [activeTab, setActiveTab] = useState('mdms');

  return (
    <section className="product-solutions-section" id="solutions" style={{ padding: '86px 0', background: '#f4f8fd' }}>
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto 40px' }}>
          <div className="sec-kicker">Core Flagship Products</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: '#0d2649', marginTop: 8 }}>
            Focused Industrial &amp; IoT Platforms
          </h2>
          <p style={{ color: '#52637a', fontSize: 17, maxWidth: 680, margin: '12px auto 0' }}>
            Our primary focus is factory machine monitoring (MDMS + Edge Dataloggers), AI Smart Parking, and DIN-rail Smart Building IoT.
          </p>
        </div>

        {/* Core Product Navigation Pills (3 Flagship Products) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 14,
            flexWrap: 'wrap',
            marginBottom: 46,
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('mdms')}
            className={`prod-tab-3d ${activeTab === 'mdms' ? 'active' : ''}`}
          >
            <Activity size={18} /> 1. MDMS &amp; Edge Datalogger
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('parking')}
            className={`prod-tab-3d ${activeTab === 'parking' ? 'active' : ''}`}
          >
            <Car size={18} /> 2. AI Smart Parking System
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`prod-tab-3d ${activeTab === 'home' ? 'active' : ''}`}
          >
            <HomeIcon size={18} /> 3. Smart Home Automation
          </button>
        </div>

        {/* Tab 1: MDMS & Industrial Datalogger */}
        {activeTab === 'mdms' && (
          <div className="prod-showcase-3d">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center' }}>
              <div>
                <div className="prod-badge-3d" style={{ background: '#eaf2fd', color: '#1351b4' }}>
                  <Activity size={16} /> CORE PRODUCT #1 · FACTORY AUTOMATION
                </div>
                <h3 style={{ fontSize: 32, color: '#0d2649', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.25 }}>
                  MDMS &amp; Industrial Edge Datalogger
                </h3>
                <p style={{ color: '#4a5b73', fontSize: 16.5, lineHeight: 1.7, marginBottom: 20 }}>
                  <b>The Problem:</b> Factory supervisors rely on manual shift registers that hide micro-stoppages, slow cycles, and delayed breakdown responses.<br />
                  <b>Our Solution:</b> Our DIN-rail IoT Datalogger taps directly into PLCs, energy meters, and machine pulses with <b>zero PLC code modification</b>, streaming real-time OEE and downtime alerts to your control room.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#f47b20" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Supported PLCs:</b> Siemens, Mitsubishi, Delta, Omron, Allen-Bradley</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#f47b20" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Protocols:</b> Modbus RTU (RS485), Modbus TCP, OPC-UA, 24V DI/DO</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#f47b20" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Live OEE &amp; Alerts:</b> Availability, Performance, Quality &amp; instant WhatsApp/SMS alerts</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#f47b20" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Offline Buffering:</b> Local flash storage keeps telemetry safe during network drops</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to="/contact?product=MDMS%20%26%20Datalogger" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: 15 }}>
                    Book MDMS Demo
                  </Link>
                  <Link to="/products?category=MDMS" className="btn btn-3d-cyan" style={{ padding: '12px 22px', fontSize: 15 }}>
                    Inspect 3D Hardware &amp; Specs →
                  </Link>
                </div>
              </div>

              <div className="prod-side-3d">
                <Suspense fallback={null}>
                  <InteractiveProduct3D mode="datalogger" label="RvmAiTech DIN-Rail MDMS Controller" />
                </Suspense>
                <h4 style={{ color: '#ffffff', fontSize: 19, margin: '16px 0 14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Database size={20} color="#38bdf8" /> Hardware &amp; Telemetry Highlights
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#1351b4', textTransform: 'uppercase', fontWeight: 800 }}>Hardware Model</span>
                    <div style={{ color: '#0d2649', fontSize: 15, fontWeight: 700, marginTop: 4 }}>RVM-MDMS-ESP32-POE-8DI-8DO (175×90×40mm ABS DIN-Rail)</div>
                  </div>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#1351b4', textTransform: 'uppercase', fontWeight: 800 }}>Connectivity &amp; Isolation</span>
                    <div style={{ color: '#0d2649', fontSize: 15, fontWeight: 700, marginTop: 4 }}>PoE Ethernet RJ45, Dual Isolated RS485, CAN 2.0B, Wi-Fi, 7–36V DC</div>
                  </div>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#f47b20', textTransform: 'uppercase', fontWeight: 800 }}>Interactive Tools</span>
                    <div style={{ color: '#0d2649', fontSize: 14.5, fontWeight: 700, marginTop: 4 }}>
                      Try our <Link to="/products?category=MDMS" style={{ color: '#1351b4', textDecoration: 'underline' }}>OEE Efficiency Calculator &amp; Wiring Guide</Link> or <Link to="/projects" style={{ color: '#1351b4', textDecoration: 'underline' }}>3D Factory Digital Twin</Link>.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: AI Smart Parking */}
        {activeTab === 'parking' && (
          <div className="prod-showcase-3d">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center' }}>
              <div>
                <div className="prod-badge-3d" style={{ background: '#fff2e8', color: '#f47b20' }}>
                  <Car size={16} /> CORE PRODUCT #2 · COMMERCIAL &amp; INDUSTRIAL PARKING
                </div>
                <h3 style={{ fontSize: 32, color: '#0d2649', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.25 }}>
                  AI Smart Parking System (ANPR + Automated Billing)
                </h3>
                <p style={{ color: '#4a5b73', fontSize: 16.5, lineHeight: 1.7, marginBottom: 20 }}>
                  <b>The Problem:</b> Manual parking gates cause entry queues, cash leakage, lost paper tickets, and zero visibility into occupied bays.<br />
                  <b>Our Solution:</b> End-to-end ANPR camera number plate recognition, automated boom barriers, separate car &amp; bike bay tracking, QR customer registration, and instant UPI exit billing.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#1351b4" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>ANPR OCR Cameras:</b> Automatic Indian HSRP plate detection at entry &amp; exit</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#1351b4" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Automated Barriers:</b> Loop sensor + relay controller opens boom barrier automatically</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#1351b4" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Slot Guidance &amp; Map:</b> Live Car, Bike, EV &amp; Reserved bay occupancy tracking</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#1351b4" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>UPI &amp; Digital Receipts:</b> Transparent duration billing with audit logs &amp; guard console</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to="/contact?product=Smart%20Parking" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: 15 }}>
                    Book Smart Parking Demo
                  </Link>
                  <Link to="/projects" className="btn btn-3d-cyan" style={{ padding: '12px 22px', fontSize: 15 }}>
                    Launch Live 3D Parking Simulator →
                  </Link>
                </div>
              </div>

              <div className="prod-side-3d">
                <h4 style={{ color: '#ffffff', fontSize: 19, margin: '0 0 14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BarChart3 size={20} color="#38bdf8" /> Complete Entry-to-Exit Workflow
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#1351b4', textTransform: 'uppercase', fontWeight: 800 }}>Step 1 · Entry Gate ANPR</span>
                    <div style={{ color: '#0d2649', fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>Camera scans number plate, logs timestamp &amp; opens barrier automatically</div>
                  </div>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#1351b4', textTransform: 'uppercase', fontWeight: 800 }}>Step 2 · Live Bay Monitoring</span>
                    <div style={{ color: '#0d2649', fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>Guard room dashboard tracks available/occupied car, bike &amp; EV bays in real time</div>
                  </div>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <span style={{ fontSize: 12, color: '#f47b20', textTransform: 'uppercase', fontWeight: 800 }}>Step 3 · Automated Exit &amp; UPI</span>
                    <div style={{ color: '#0d2649', fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>Exit ANPR calculates duration fee, verifies UPI/Fastag payment &amp; lifts barrier</div>
                  </div>
                </div>
                <div style={{ marginTop: 18 }}>
                  <Link to="/projects" style={{ color: '#38bdf8', fontWeight: 700, fontSize: 14.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    Try our Interactive 3D Smart Parking Prototype <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Smart Home Automation */}
        {activeTab === 'home' && (
          <div className="prod-showcase-3d">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center' }}>
              <div>
                <div className="prod-badge-3d" style={{ background: '#eafaf1', color: '#107e44' }}>
                  <HomeIcon size={16} /> CORE PRODUCT #3 · SMART BUILDING &amp; HOME IOT
                </div>
                <h3 style={{ fontSize: 32, color: '#0d2649', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.25 }}>
                  Smart Home &amp; Building Automation
                </h3>
                <p style={{ color: '#4a5b73', fontSize: 16.5, lineHeight: 1.7, marginBottom: 20 }}>
                  Automate lights, ACs, water pumps, and curtains using our industrial-grade 8-channel DIN-rail relay hubs or compact retrofit switch modules — with full local offline control so your physical wall switches always keep working.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#107e44" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>8CH Heavy-Duty Relays:</b> 10A opto-isolated outputs for lights, fans &amp; AC contactors</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#107e44" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Offline-First Control:</b> Works on local Wi-Fi/LAN even when internet is down</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#107e44" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Retrofit &amp; DIN-Rail:</b> Zero wall breaking for existing homes or full DB panel wiring</span>
                  </div>
                  <div className="prod-check-3d">
                    <CheckCircle2 size={18} color="#107e44" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14.5, color: '#2a3a52' }}><b>Voice &amp; App Scenes:</b> Mobile app schedules, energy tracking, Alexa &amp; Google Home</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to="/contact?product=Smart%20Home%20Automation" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: 15 }}>
                    Book Free Site Survey
                  </Link>
                  <Link to="/products?category=Smart%20Home%20Automation" className="btn btn-3d-cyan" style={{ padding: '12px 22px', fontSize: 15 }}>
                    Inspect 3D Controller Module →
                  </Link>
                </div>
              </div>

              <div className="prod-side-3d">
                <Suspense fallback={null}>
                  <InteractiveProduct3D mode="home" label="RVM-HA-ESP32-8DI-8RO Smart Home Hub" />
                </Suspense>
                <h4 style={{ color: '#ffffff', fontSize: 19, margin: '16px 0 14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Zap size={20} color="#38bdf8" /> Hardware &amp; Kit Options
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <b style={{ color: '#0d2649', fontSize: 15 }}>HA-Lite (Retrofit Switch Kit)</b>
                    <div style={{ color: '#52637a', fontSize: 13, marginTop: 3 }}>For 1–3 BHK flats &amp; apartments (lighting, fans, geyser)</div>
                  </div>
                  <div className="prod-highlight-3d" style={{ display: 'block' }}>
                    <b style={{ color: '#0d2649', fontSize: 15 }}>RVM-HA-8DI-8RO (DIN-Rail Panel Hub)</b>
                    <div style={{ color: '#52637a', fontSize: 13, marginTop: 3 }}>Centralized DB panel controller for villas, offices &amp; commercial buildings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SEPARATED: OTHER SERVICES & UPCOMING PRODUCTS */}
        <div style={{ marginTop: 56, paddingTop: 40, borderTop: '1px solid #d6e4f7' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div>
              <div className="sec-kicker" style={{ fontSize: 12 }}>Additional Engineering &amp; Roadmap</div>
              <h3 style={{ fontSize: 24, color: '#0d2649', margin: '4px 0 0', fontWeight: 800 }}>
                Other Services &amp; Upcoming Products
              </h3>
            </div>
            <Link to="/software-development" className="card-link" style={{ fontSize: 14.5 }}>
              View all custom engineering capabilities →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 22,
            }}
          >
            {/* Custom PLC / PCB / Vision */}
            <div className="sol-card card link card-dynamic hover-blue" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div className="sol-ico card-icon-wrap" style={{ margin: 0 }}>
                    <Wrench size={22} />
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 20, background: '#eaf2fd', color: '#1351b4' }}>
                    Custom Service
                  </span>
                </div>
                <h4 style={{ fontSize: 19, color: '#0d2649', margin: '0 0 8px' }}>Custom PCB, PLC &amp; Vision QC</h4>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
                  Bespoke embedded PCB design (ESP32/STM32), SCADA/HMI integration, and camera-based conveyor quality inspection built to project specs.
                </p>
              </div>
              <Link to="/software-development" className="card-link card-action-link" style={{ fontSize: 14 }}>
                Explore Custom Engineering →
              </Link>
            </div>

            {/* School ERP */}
            <div className="sol-card card link card-dynamic hover-blue" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div className="sol-ico card-icon-wrap" style={{ margin: 0 }}>
                    <GraduationCap size={22} />
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 20, background: '#eafaf1', color: '#107e44' }}>
                    Custom Software
                  </span>
                </div>
                <h4 style={{ fontSize: 19, color: '#0d2649', margin: '0 0 8px' }}>School ERP Suite</h4>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
                  Campus software for admissions, fee management, RFID/biometric attendance integration, and parent portals deployed on request.
                </p>
              </div>
              <Link to="/contact?subject=School%20ERP%20Enquiry" className="card-link card-action-link" style={{ fontSize: 14 }}>
                Request Scope &amp; Quote →
              </Link>
            </div>

            {/* Hotel ERP — Clearly Marked Coming Soon */}
            <div className="sol-card card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f8fafc', border: '1px dashed #cbd5e1' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div className="sol-ico card-icon-wrap" style={{ margin: 0, opacity: 0.85 }}>
                    <Hotel size={22} />
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 800, padding: '4px 10px', borderRadius: 20, background: '#fff7ed', color: '#c2410c', border: '1px solid #fdba74' }}>
                    <Clock size={12} /> Coming Soon
                  </span>
                </div>
                <h4 style={{ fontSize: 19, color: '#0d2649', margin: '0 0 8px' }}>Hotel &amp; Resort PMS</h4>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 16, color: '#52637a' }}>
                  Currently under active development. Planned modules include front-desk reservations, room billing, and restaurant POS integration.
                </p>
              </div>
              <Link to="/contact?subject=Hotel%20PMS%20Early%20Access" className="card-link" style={{ fontSize: 14, color: '#c2410c' }}>
                Register for Early Access →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
