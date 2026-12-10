import { PageHero } from './_hero.jsx';
import Seo from '../components/Seo';
import { useSite } from '../api/SiteContext';
import { getSiteContact } from '../api/contactInfo';
import { ShieldCheck, Camera, Mail, MapPin, Phone } from 'lucide-react';

export default function PrivacyPolicy() {
  const { content } = useSite();
  const info = getSiteContact(content);
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy policy of RvmAiTech covering website enquiries, industrial MDMS telemetry, and Smart Parking ANPR camera & license plate data protection."
        path="/privacy"
      />
      <PageHero kicker="Legal & Compliance" title="Privacy Policy" sub="Transparent data handling for website visitors, industrial MDMS clients, and Smart Parking ANPR deployments." />

      <section style={{ padding: '70px 0 90px', background: '#ffffff' }}>
        <div className="wrap" style={{ maxWidth: 860, color: '#3f4d63', fontSize: 16, lineHeight: 1.8 }}>
          <div style={{ background: '#f5f9ff', border: '1px solid #d4e3f8', borderRadius: 14, padding: '20px 24px', marginBottom: 36, display: 'flex', alignItems: 'center', gap: 14 }}>
            <ShieldCheck size={28} color="#1351b4" style={{ flexShrink: 0 }} />
            <div>
              <b style={{ color: '#0d2649', fontSize: 16 }}>Last Updated: December 2026</b>
              <div style={{ fontSize: 14, color: '#5b6c84' }}>Applicable to RvmAiTech website visitors, industrial MDMS/IoT customers, and Smart Parking facility operators &amp; end-users.</div>
            </div>
          </div>

          <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 32, marginBottom: 12 }}>1. Information We Collect on Our Website</h3>
          <p>
            When you interact with <b>RvmAiTech</b> through our website enquiry forms, demo booking requests, or direct email/WhatsApp channels, we collect only operational information required to respond to your request:
          </p>
          <ul style={{ paddingLeft: 22, marginBottom: 20 }}>
            <li><b>Contact Details:</b> Name, business email, phone/WhatsApp number, designation, and company or facility name.</li>
            <li><b>Project &amp; Technical Requirements:</b> Machine types, PLC models, parking bay count, or automation scope shared voluntarily for scoping and quotation.</li>
            <li><b>Basic Usage Analytics:</b> Aggregated, non-personally-identifiable site performance metrics (pages visited, browser type) used to improve website reliability.</li>
          </ul>

          <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 32, marginBottom: 12 }}>2. How We Use Your Data</h3>
          <ul style={{ paddingLeft: 22, marginBottom: 20 }}>
            <li>To prepare technical proposals, commercial quotations, and architecture recommendations.</li>
            <li>To schedule and deliver live demos, pilot deployments, and on-site engineering support.</li>
            <li>We <b>never</b> sell, rent, or share your personal contact details, plant data, or vehicle logs with third-party data brokers or advertisers.</li>
          </ul>

          <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 32, marginBottom: 12 }}>3. Industrial Data Confidentiality (MDMS &amp; Edge Dataloggers)</h3>
          <p>
            All factory machine telemetry — including shift counts, PLC registers, downtime codes, and OEE metrics — remains the exclusive property of the client plant. Systems can be deployed <b>100% on-premise inside the factory LAN</b> or via encrypted TLS/SSL cloud channels with role-based access control.
          </p>

          {/* DEDICATED SMART PARKING ANPR & LICENSE PLATE DATA SECTION */}
          <div style={{ background: '#f8fbff', border: '1.5px solid #bfdbfe', borderRadius: 14, padding: '24px 26px', margin: '32px 0' }}>
            <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 0, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Camera size={22} color="#1351b4" /> 4. Smart Parking: ANPR Camera, License Plate &amp; Visitor Data
            </h3>
            <p style={{ marginTop: 0 }}>
              For commercial, residential, and industrial facilities deploying the <b>RvmAiTech AI Smart Parking System</b>, Automatic Number Plate Recognition (ANPR) cameras and gate kiosks process vehicle and session data strictly for access control, occupancy tracking, and automated billing:
            </p>
            <ul style={{ paddingLeft: 22, marginBottom: 14 }}>
              <li><b>Data Captured at Entry/Exit:</b> Vehicle registration plate image &amp; OCR text (e.g., HSRP number), vehicle category (car/bike/EV/commercial), entry &amp; exit timestamps, assigned parking bay ID, and payment transaction reference (UPI/receipt ID). Optional kiosk registration may collect visitor name and mobile number solely for digital receipt / WhatsApp bill delivery.</li>
              <li><b>No Biometric or Facial Recognition:</b> ANPR cameras are angled and configured exclusively for vehicle license plate detection; RvmAiTech does not perform facial recognition or biometric profiling of drivers or passengers.</li>
              <li><b>Data Controller &amp; Storage Location:</b> The parking facility owner/operator acts as the primary Data Fiduciary/Controller. RvmAiTech supports <b>local on-premise edge storage</b> inside the facility’s guard-room server so camera footage never leaves the premises unless cloud sync is explicitly enabled by the operator.</li>
              <li><b>Retention &amp; Automatic Purge:</b> Raw gate camera snapshots and license plate logs follow configurable auto-deletion schedules (default <b>30 to 90 days</b>, or as required by local law/security policy). Billing audit summaries are retained only as required for statutory accounting compliance.</li>
              <li><b>Signage &amp; Visitor Rights (India DPDP Act):</b> Facility operators are advised to display clear ANPR/CCTV monitoring notices at parking entrances. Visitors may request access, correction, or deletion of their session contact details through the facility operator or by contacting our compliance desk below.</li>
            </ul>
          </div>

          <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 32, marginBottom: 12 }}>5. Data Protection &amp; Security Controls</h3>
          <p>
            We apply industry-standard safeguards including HTTPS/TLS encryption in transit, hashed authentication credentials, role-based access control, firewalled servers, and strict HTTP security headers to protect against unauthorized access or tampering.
          </p>

          <h3 style={{ color: '#0d2649', fontSize: 22, marginTop: 32, marginBottom: 12 }}>6. Contact &amp; Grievance Redressal</h3>
          <p>
            For any privacy questions, ANPR data deletion requests, or compliance enquiries, please contact our team:
          </p>
          <div style={{ background: '#f8fbff', border: '1px solid #dce8f8', borderRadius: 12, padding: '20px 24px', marginTop: 16 }}>
            <b style={{ color: '#0d2649', fontSize: 16 }}>RvmAiTech</b>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}><MapPin size={16} color="#f47b20" /> {info.address}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}><Mail size={16} color="#f47b20" /> <a href={`mailto:${info.email}`} style={{ color: '#1351b4' }}>{info.email}</a></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}><Phone size={16} color="#f47b20" /> <a href={info.phoneHref} style={{ color: '#1351b4' }}>{info.phone}</a></div>
          </div>
        </div>
      </section>
    </>
  );
}
