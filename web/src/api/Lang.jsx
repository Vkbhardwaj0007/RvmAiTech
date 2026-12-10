import { createContext, useContext, useState, useEffect } from 'react';

const STR = {
  en: {
    get_quote: 'Get a Quote',
    book_audit: 'Book Demo',
    hero_eyebrow: 'Industrial Automation & AI Systems · Faridabad, India',
    hero_l1: 'Machine Monitoring (MDMS),',
    hero_l2: 'PLC Integration & Smart Parking.',
    hero_lead: 'Non-intrusive edge dataloggers, real-time factory OEE & PLC telemetry, and automated ANPR Smart Parking systems — engineered in-house from DIN-rail hardware to cloud dashboards.',
    hero_cta1: 'Book a Free Demo',
    hero_cta2: 'Explore Core Products',
  },
  hi: {
    get_quote: 'कोटेशन लें',
    book_audit: 'डेमो बुक करें',
    hero_eyebrow: 'इंडस्ट्रियल ऑटोमेशन और AI सिस्टम्स · फरीदाबाद, भारत',
    hero_l1: 'मशीन मॉनिटरिंग (MDMS),',
    hero_l2: 'PLC इंटीग्रेशन और स्मार्ट पार्किंग।',
    hero_lead: 'फैक्ट्रियों के लिए नॉन-इंट्रूसिव एज डेटालॉगर, लाइव OEE और PLC मॉनिटरिंग, और ऑटोमेटेड ANPR स्मार्ट पार्किंग सिस्टम — इन-हाउस हार्डवेयर और डैशबोर्ड के साथ।',
    hero_cta1: 'फ्री डेमो बुक करें',
    hero_cta2: 'मुख्य प्रोडक्ट्स देखें',
  },
};
// nav label map en -> hi
export const NAV_HI = {
  'Home': 'होम', 'About Us': 'हमारे बारे में', 'Our Leadership': 'हमारी लीडरशिप',
  'In News': 'समाचार में', 'Careers': 'करियर', 'Services': 'सेवाएं',
  'Technologies': 'तकनीक', 'Products': 'उत्पाद', 'MDMS': 'MDMS',
  'Datalogger': 'डेटालॉगर', 'Home Automation': 'होम ऑटोमेशन',
  'Smart Parking': 'स्मार्ट पार्किंग', 'Smart Home Automation': 'स्मार्ट होम ऑटोमेशन',
  'School ERP': 'स्कूल ERP', 'Hotel ERP': 'होटल ERP',
  'All Products': 'सभी प्रोडक्ट्स', 'Projects': 'प्रोजेक्ट्स', 'More': 'और',
  'Blogs': 'ब्लॉग', 'Contact': 'संपर्क',
  'Software Development': 'सॉफ्टवेयर डेवलपमेंट',
  'IoT & Software Development': 'IoT एवं सॉफ्टवेयर डेवलपमेंट',
  'Overview & Capabilities': 'अवलोकन और क्षमताएं',
  'Industrial IoT & Edge Telemetry': 'इंडस्ट्रियल IoT और टेलीमेट्री',
  'Custom Web & Cloud Apps': 'कस्टम वेब व क्लाउड ऐप्स',
  'ERP Systems (School & Hotel)': 'ERP सिस्टम (स्कूल और होटल)',
  'School ERP Suite': 'स्कूल ERP सुइट',
  'Hotel & Resort PMS': 'होटल एवं रिसॉर्ट PMS',
};

const LangCtx = createContext({ lang: 'en', t: (k) => k, setLang: () => {} });
export function LangProvider({ children }) {
  const [lang, setLangState] = useState('en');
  useEffect(() => { localStorage.setItem('rv_lang', lang); document.documentElement.lang = lang; }, [lang]);
  const t = (k) => (STR[lang] && STR[lang][k]) || STR.en[k] || k;
  const navLabel = (en) => lang === 'hi' ? (NAV_HI[en] || en) : en;
  return <LangCtx.Provider value={{ lang, setLang: setLangState, t, navLabel }}>{children}</LangCtx.Provider>;
}
export function useLang() { return useContext(LangCtx); }
