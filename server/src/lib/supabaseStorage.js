const fs = require('fs');
const path = require('path');

/**
 * Supabase Storage Uploader (Hinglish guide):
 * Render free tier par local disk ephemeral hoti hai (restart pe files udd jati hain).
 * Jab `.env` ya Render Environment Variables me `SUPABASE_URL` aur `SUPABASE_SERVICE_ROLE_KEY`
 * set honge, to ye helper har uploaded image/video ko direct Supabase Storage bucket me
 * permanently save karega aur public HTTPS URL return karega.
 *
 * Agar Supabase credentials abhi set nahi hain, to `isSupabaseStorageEnabled()` false return
 * karega aur server bina error ke local `/uploads/` fallback use karega.
 */

function getSupabaseConfig() {
  const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const serviceKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const bucket = String(process.env.SUPABASE_STORAGE_BUCKET || 'rvmaitech-media').trim();
  return { url, serviceKey, bucket };
}

function isSupabaseStorageEnabled() {
  const { url, serviceKey, bucket } = getSupabaseConfig();
  return Boolean(url && serviceKey && bucket);
}

async function uploadToSupabaseStorage({ localFilePath, filename, mimeType }) {
  const { url, serviceKey, bucket } = getSupabaseConfig();
  if (!url || !serviceKey || !bucket) {
    throw new Error('Supabase Storage env variables are not configured');
  }

  // Safe folder structure: images/ ya videos/ bucket ke andar
  const folder = String(mimeType || '').startsWith('video/') ? 'videos' : 'images';
  const safeName = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectPath = `${folder}/${safeName}`;

  const buffer = await fs.promises.readFile(localFilePath);
  const endpoint = `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${objectPath}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      'Content-Type': mimeType || 'application/octet-stream',
      'x-upsert': 'true',
    },
    body: buffer,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Supabase upload failed (${response.status}): ${errText.slice(0, 200)}`);
  }

  // Local temporary disk copy clean kar do taaki server disk full na ho
  await fs.promises.unlink(localFilePath).catch(() => {});

  return {
    storage: 'supabase',
    bucket,
    path: objectPath,
    url: `${url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${objectPath}`,
  };
}

module.exports = {
  getSupabaseConfig,
  isSupabaseStorageEnabled,
  uploadToSupabaseStorage,
};
