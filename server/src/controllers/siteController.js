const SiteContent = require('../models/SiteContent');
const { clearSeoCache } = require('../lib/seoHtml');

// Saari site settings (contact, logo, hero, seo, sections) fetch karne ke liye
async function getAll(req, res) {
  const docs = await SiteContent.find().lean();
  res.json({ content: Object.fromEntries(docs.map((d) => [d.key, d.value])) });
}

// Kisi ek setting key ko fetch karne ke liye
async function getOne(req, res) {
  const d = await SiteContent.findOne({ key: req.params.key }).lean();
  res.json({ key: req.params.key, value: d?.value ?? null });
}

// Admin se koi bhi setting update karne par DB me upsert aur SEO cache refresh
async function set(req, res) {
  const { key, value } = req.body;
  if (!key) return res.status(400).json({ message: 'key required' });
  await SiteContent.findOneAndUpdate({ key }, { $set: { value } }, { upsert: true });
  if (key === 'seo') clearSeoCache();
  res.json({ ok: true });
}

module.exports = { getAll, getOne, set };
