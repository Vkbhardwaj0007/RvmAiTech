const router = require('express').Router();
const { protect, requireAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { uploadLimiter } = require('../middleware/publicLimit');
const { publicUrlFor } = require('../lib/publicUrl');
const { isSupabaseStorageEnabled, uploadToSupabaseStorage } = require('../lib/supabaseStorage');

/**
 * Admin-only media upload route (Hinglish guide):
 * 1. Sirf logged-in admin hi upload kar sakta hai (protect + requireAdmin).
 * 2. Agar `.env` / Render me Supabase Storage configured hai (`SUPABASE_URL` +
 *    `SUPABASE_SERVICE_ROLE_KEY`), to file Supabase Storage bucket me permanently
 *    upload hogi aur public HTTPS URL return hoga.
 * 3. Warna local `/uploads/` folder fallback use hota hai.
 */
router.post(
  '/',
  protect,
  requireAdmin,
  uploadLimiter(),
  (req, res, next) =>
    upload.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          message:
            err.code === 'LIMIT_FILE_SIZE'
              ? 'That file is too large'
              : 'Only image or video files are allowed',
        });
      }
      next();
    }),
  async (req, res, next) => {
    if (!req.file) return res.status(400).json({ message: 'No file received' });

    try {
      if (isSupabaseStorageEnabled()) {
        const uploaded = await uploadToSupabaseStorage({
          localFilePath: req.file.path,
          filename: req.file.filename,
          mimeType: req.file.mimetype,
        });
        return res.json({ url: uploaded.url, storage: 'supabase', bucket: uploaded.bucket });
      }
      return res.json({
        url: publicUrlFor(req, `/uploads/${req.file.filename}`),
        storage: 'local',
      });
    } catch (err) {
      return next(err);
    }
  }
);

module.exports = router;
