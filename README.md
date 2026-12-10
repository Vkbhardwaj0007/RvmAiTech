# RvmAiTech Website & Admin CMS

**RvmAiTech** (Faridabad, India) ki official website aur Admin CMS — focused on **Industrial Machine Monitoring (MDMS)**, **Non-Intrusive PLC Edge Dataloggers**, **AI Smart Parking (ANPR + UPI Billing)**, aur **Smart Building/Home IoT Automation**.

---

## Architecture Overview

- **Frontend (`web/`):** React 18 + Vite + Three.js (desktop 3D hardware & digital twin demos, mobile par lightweight).
- **Backend (`server/`):** Node.js + Express + MongoDB (Mongoose).
- **Media Storage:** **Supabase Storage** support (jab `SUPABASE_URL` aur `SUPABASE_SERVICE_ROLE_KEY` set hon, to sabhi images/videos permanently Supabase bucket me save hoti hain; warna local `/uploads/` fallback use hota hai).
- **Security:** Argon2id password hashing, short-lived JWT + httpOnly Refresh Token cookies, CSRF protection, Helmet CSP, Zod schema validation, aur IP/account rate limiting. Har Admin write/delete request server par `protect` + `requireAdmin` check karti hai.

---

## Admin Panel (`/admin`) — Kya-Kya Control Hota Hai

1. **Settings (`/admin/settings`):**
   - **Logo:** Brand logo upload / reset.
   - **Contact Details:** Phone, WhatsApp number, Business Email, Office Address, Tagline (poori site par auto-update hota hai).
   - **Homepage Headings & Buttons:** Hero eyebrow, Headline Line 1 & 2, Subtitle, Primary/Secondary/Third Button Text, Bottom CTA text.
   - **Homepage Sections (Show/Hide & Order):** Kisi bhi homepage section ko checkbox se hide/show aur `↑ / ↓` se reorder karein.
   - **SEO & Google Verification:** Default SEO Title, Description, WhatsApp/LinkedIn Share Image (`og:image`), aur Google Search Console verification code (code khaali ho to `<meta name="google-site-verification">` render nahi hota).
   - **Hero Banner / Demo Videos & Social Links:** Hero image ya loop videos upload karein.
2. **Products (`/admin/products`):**
   - Har product me Name, Category, **`Coming Soon` checkbox**, Summary, **Problem**, **Solution**, **Supported PLC Brands & Protocols**, Features, Specs, **Primary Photo**, **Gallery Photos**, **Demo Video Upload / YouTube link**, Order, aur Published toggle.
3. **Leads & Enquiries (`/admin/messages` & `/admin/applications`):**
   - Contact form, Demo Booking modal, aur Audit requests ki poori lead list.
4. **Services, Projects, Team, Clients, Pages, About (`/admin/*`):**
   - Sabhi sections ka add/edit/delete/show/hide aur order control.

---

## Environment Variables (`server/.env` & Render Dashboard)

**IMPORTANT:** Koi bhi database password, JWT secret ya API key code me hardcode mat karein. Hamesha `server/.env` (local) ya Render Environment Variables me set karein:

```env
PORT=4000
NODE_ENV=production
SERVE_CLIENT=true
TRUST_PROXY=1

# Database (MongoDB Atlas)
MONGO_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>/<DB>?retryWrites=true&w=majority

# Auth JWT Secret (min 32 random chars: openssl rand -base64 48)
JWT_SECRET=<LONG_RANDOM_SECRET>

# Allowed Origins
CORS_ORIGIN=https://rvmaitech.com,https://www.rvmaitech.com,https://rvmaitech-com.onrender.com
CLIENT_URL=https://rvmaitech.com
SITE_URL=https://rvmaitech.com

# Supabase Storage (Images & Demo Videos permanent cloud storage ke liye)
SUPABASE_URL=https://<YOUR_PROJECT_ID>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<YOUR_SERVICE_ROLE_KEY_BACKEND_ONLY>
SUPABASE_STORAGE_BUCKET=rvmaitech-media

# Optional: Google Search Console token fallback (ya Admin -> Settings -> SEO me set karein)
GOOGLE_SITE_VERIFICATION=
```

### Supabase Storage Setup (2 Minute Guide)
1. [Supabase](https://supabase.com) dashboard me naya project banayein.
2. **Storage → New Bucket** par click karein, naam `rvmaitech-media` rakhein aur **Public bucket** ON kar dein.
3. **Project Settings → API** se `Project URL` (`SUPABASE_URL`) aur `service_role` key (`SUPABASE_SERVICE_ROLE_KEY`) copy karke Render Environment Variables me paste kar dein.
4. Render redeploy hone ke baad `/admin` se upload ki gayi har image/video permanently Supabase Storage me save hogi!

---

## Local Development & Testing

```bash
# 1. Backend tests (unit + HTTP security tests)
cd server
npm install
npm test

# 2. Backend server start (port 4000)
npm run dev

# 3. Frontend build / dev (port 5173)
cd ../web
npm install
npm run dev      # local dev
npm run build    # production build -> web/dist
```
