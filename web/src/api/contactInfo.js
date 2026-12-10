/**
 * Central Contact & WhatsApp Helper (Hinglish guide):
 * Saare pages (Footer, Contact, About, Privacy, WhatsAppFloat, ProductDetail)
 * yahi helper use karte hain taaki Admin -> Settings me Phone/WhatsApp/Email/Address
 * badalte hi poori website par automatically update ho jaye.
 */
export function getSiteContact(content) {
  const c = content?.contact || {};
  const s = content?.social || {};

  const email = c.email || 'rvmaitech2026@gmail.com';
  const phone = c.phone || '+91 70520 50656';
  const address = c.address || 'Sharmik Vihar, Sector 31, Faridabad, Haryana — 121003, India';
  const tagline = c.tagline || 'Industrial Machine Monitoring (MDMS), PLC Integration, Edge Dataloggers & AI Smart Parking — engineered in Faridabad, India.';

  const rawWa = String(s.whatsapp || phone || '').trim();
  const digits = rawWa.replace(/[^0-9]/g, '');
  const waNumber = digits.length === 10 ? `91${digits}` : digits;

  const waUrl = (message = '') => {
    if (!rawWa) return '/contact';
    if (rawWa.startsWith('http')) return rawWa;
    const base = `https://wa.me/${waNumber}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  };

  return {
    email,
    phone,
    phoneHref: `tel:${phone.replace(/\s+/g, '')}`,
    address,
    tagline,
    waNumber,
    waUrl,
  };
}
