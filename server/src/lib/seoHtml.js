const fs = require('fs');
const path = require('path');
const SiteContent = require('../models/SiteContent');

/**
 * Dynamic SEO & Google Verification HTML injector (Hinglish guide):
 * Jab Express server frontend ka `index.html` bhejta hai, tab ye helper
 * database (SiteContent -> key: "seo") se latest SEO title, description,
 * share image (og:image) aur Google Search Console verification code padhta hai.
 *
 * Fayda:
 * 1. Google bot aur WhatsApp/LinkedIn crawler ko bina JS chalaye asli meta tags milte hain.
 * 2. Agar Admin ne Google verification code khaali chhoda ho, to tag bilkul render nahi hota.
 * 3. Har request par DB hit bachane ke liye 30 second ka chhota memory cache rakha gaya hai.
 */

let cachedSeo = null;
let cachedAt = 0;
const CACHE_TTL_MS = 30 * 1000;

function clearSeoCache() {
  cachedSeo = null;
  cachedAt = 0;
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function getSeoConfig() {
  const now = Date.now();
  if (cachedSeo !== null && now - cachedAt < CACHE_TTL_MS) {
    return cachedSeo;
  }
  try {
    const doc = await SiteContent.findOne({ key: 'seo' }).lean();
    cachedSeo = doc && typeof doc.value === 'object' && doc.value ? doc.value : {};
    cachedAt = now;
  } catch {
    // Agar DB temporarily unavailable ho to crash mat karo, default HTML serve karo
    return cachedSeo || {};
  }
  return cachedSeo;
}

async function renderIndexHtml(distDir) {
  const indexFile = path.join(distDir, 'index.html');
  let html = fs.readFileSync(indexFile, 'utf8');
  const seo = await getSeoConfig();

  // 1. Google Search Console Verification tag — sirf tab dikhao jab asli code diya ho
  const rawCode = String(seo.googleVerification || process.env.GOOGLE_SITE_VERIFICATION || '').trim();
  // Agar user ne galti se "google-site-verification=XXXX" poora paste kar diya ho to token nikal lo
  const cleanCode = rawCode.replace(/^google-site-verification=/i, '').trim();
  const verificationTag = cleanCode
    ? `<meta name="google-site-verification" content="${escapeAttr(cleanCode)}" />`
    : '';
  html = html.replace('<!-- RVMAITECH_DYNAMIC_VERIFICATION -->', verificationTag);

  // 2. Dynamic SEO Title (agar Admin -> Settings -> SEO me set hai)
  if (seo.title && String(seo.title).trim()) {
    const t = String(seo.title).trim();
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(t)}</title>`);
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${escapeAttr(t)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${escapeAttr(t)}" />`
    );
  }

  // 3. Dynamic SEO Description
  if (seo.description && String(seo.description).trim()) {
    const d = String(seo.description).trim();
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${escapeAttr(d)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${escapeAttr(d)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${escapeAttr(d)}" />`
    );
  }

  // 4. Dynamic Share Image (og:image / twitter:image)
  if (seo.ogImage && String(seo.ogImage).trim()) {
    const img = String(seo.ogImage).trim();
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:image" content="${escapeAttr(img)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:image:secure_url" content="${escapeAttr(img)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:image" content="${escapeAttr(img)}" />`
    );
  }

  return html;
}

module.exports = { renderIndexHtml, clearSeoCache, getSeoConfig };
