/**
 * Homepage sections ki default list aur order (Hinglish guide):
 * Admin -> Settings -> Homepage Sections se kisi bhi section ko
 * Show/Hide ya Up/Down reorder kiya ja sakta hai.
 */
export const DEFAULT_HOME_SECTIONS = [
  { id: 'stats', label: 'Key Engineering Highlights Bar', visible: true },
  { id: 'intro', label: 'Page Intro Block (from Admin → Pages)', visible: true },
  { id: 'solutions', label: 'Core Flagship Products (MDMS, Smart Parking, Smart Home) & Other Services', visible: true },
  { id: 'services', label: 'Services Overview Grid', visible: true },
  { id: 'workflow', label: 'Our 6-Step Engineering Workflow', visible: true },
  { id: 'technologies', label: 'Core Technologies (Robotics, Vision, AI)', visible: true },
  { id: 'whyChoose', label: 'Why Choose RvmAiTech', visible: true },
  { id: 'clients', label: 'Companies We Work With (shows only if added in Admin)', visible: true },
  { id: 'benchmarks', label: 'Shop-Floor Benchmarks & Pilot Process', visible: true },
  { id: 'industries', label: 'Industries We Automate', visible: true },
  { id: 'faq', label: 'Frequently Asked Questions (FAQ)', visible: true },
  { id: 'auditBanner', label: 'Company Automation Audit Banner', visible: true },
  { id: 'cta', label: 'Bottom Demo & Quote CTA Banner', visible: true },
];

// Admin me saved order ko merge karta hai taaki koi naya section miss na ho
export function mergeHomeSections(saved) {
  if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_HOME_SECTIONS;
  const map = new Map(DEFAULT_HOME_SECTIONS.map((s) => [s.id, s]));
  const result = [];
  const seen = new Set();

  for (const item of saved) {
    if (item && item.id && map.has(item.id) && !seen.has(item.id)) {
      seen.add(item.id);
      result.push({
        ...map.get(item.id),
        visible: item.visible !== false,
      });
    }
  }
  for (const def of DEFAULT_HOME_SECTIONS) {
    if (!seen.has(def.id)) result.push(def);
  }
  return result;
}
