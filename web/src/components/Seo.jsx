import { useEffect } from 'react';
import { useSite } from '../api/SiteContext';

// Helper: DOM me meta tag update ya create karta hai (agar content empty ho to remove kar sakta hai)
function setMeta(selector, attr, name, content, removeIfEmpty = false) {
  let el = document.querySelector(selector);
  if (!content) {
    if (removeIfEmpty && el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamic SEO component:
 * Admin -> Settings -> SEO se aaye default title, description, share image (og:image)
 * aur Google verification code ko page-level props ke saath sync karta hai.
 */
export default function Seo({ title, description, image, path }) {
  const { content } = useSite();
  const seo = content?.seo || {};

  useEffect(() => {
    const baseTitle = seo.title || 'RvmAiTech — Machine Monitoring (MDMS), PLC Integration & AI Smart Parking';
    const fullTitle = title ? `${title} · RvmAiTech` : baseTitle;
    document.title = fullTitle;

    const finalDesc = description || seo.description || '';
    if (finalDesc) {
      setMeta('meta[name="description"]', 'name', 'description', finalDesc);
      setMeta('meta[property="og:description"]', 'property', 'og:description', finalDesc);
      setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', finalDesc);
    }

    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);

    const finalImg = image || seo.ogImage || '';
    if (finalImg) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', finalImg);
      setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', finalImg);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', finalImg);
    }

    // Google Search Console verification code — sirf tab dikhao jab admin me bhara ho
    if (seo.googleVerification !== undefined) {
      const cleanCode = String(seo.googleVerification || '')
        .replace(/^google-site-verification=/i, '')
        .trim();
      setMeta('meta[name="google-site-verification"]', 'name', 'google-site-verification', cleanCode, true);
    }

    const canonicalUrl = `https://rvmaitech.com${path || window.location.pathname}`;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }, [title, description, image, path, seo.title, seo.description, seo.ogImage, seo.googleVerification]);

  return null;
}
