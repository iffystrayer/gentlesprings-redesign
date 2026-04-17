# Deployment Guide - gentlesprings.care
Project: High-Empathy Redesign
Focus: Stealth Admin, Glassmorphism, and Performance

---

## 1. Frontend Deployment (Next.js)
The frontend is designed for high-performance and SEO.

### Recommended Hosting: Vercel or Netlify
1. **Connect Repository:** Link the `gentlesprings-redesign` repo.
2. **Build Command:** `npm run build` (or `yarn build`).
3. **Environment Variables:**
   - `NEXT_PUBLIC_API_URL`: The URL of your deployed FastAPI backend (e.g., `https://api.gentlesprings.care`).

---

## 2. Backend Deployment (FastAPI + PostgreSQL)
The backend implements the "Stealth Profile" to ensure the admin portal is hidden.

### Recommended Hosting: Railway.app or DigitalOcean App Platform
1. **Database:** Provision a managed PostgreSQL instance.
2. **Env Vars:**
   - `DATABASE_URL`: Connection string for PostgreSQL.
   - `SECRET_ADMIN_PATH`: The obfuscated route for your admin portal (e.g., `gs-internal-portal-x92`).
   - `ADMIN_SECRET_KEY`: A strong key for JWT authentication.
3. **CORS Config:** Ensure the backend only accepts requests from your frontend domain.

---

## 3. Deployment Checklist
- [ ] **DNS:** Set up `gentlesprings.care` to point to the frontend provider.
- [ ] **SSL:** Ensure HTTPS is active (handled by Vercel/Railway).
- [ ] **SEO:** Add the `sitemap.xml` and `robots.txt` (blocking the admin path).
- [ ] **Lead Test:** Submit a test "Conversational Form" and verify it appears in the Admin Kanban board.

---

## 4. Maintenance
- **Lead Management:** Use the stealth admin route to move leads from `New` $\rightarrow$ `Contacted` $\rightarrow$ `Onboarded`.
- **Analytics:** Check the internal dashboard for conversion rates and care-type distribution.
