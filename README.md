# JahidoGraphy — Personal Branding & Visual Storytelling Website

An interactive 3D personal branding website for **Jahid Hassan (JahidoGraphy)**, a Bangladeshi visual storyteller, video editor, and creative thinker.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Three.js, GSAP (`ScrollTrigger`), Lucide Icons
- **Backend**: Python Flask (`backend/app.py`) for validated, rate-limited contact form handling

---

## Getting Started

### 1. Frontend Setup
```bash
npm install
npm run dev
```
The Vite dev server runs at `http://localhost:5173` and proxies `/api/*` requests to `http://127.0.0.1:5000`.

### 2. Backend Setup (Contact Form API)
```bash
python3 -m venv backend/.venv
source backend/.venv/bin/activate
pip install -r backend/requirements.txt
cp .env.example .env
python backend/app.py
```

---

## Production Build & Deployment

### Build Frontend
```bash
npm run build
```
Outputs optimized static assets to `dist/`. Deploy `dist/` to Vercel, Netlify, Cloudflare Pages, or serve behind Nginx.

### Run Backend in Production
```bash
gunicorn -w 2 -b 0.0.0.0:5000 backend.app:app
```

---

## Where to Update Content & Replace Placeholders
All brand copy, projects, ideas, and links are centralized in `src/data/`:
- `src/data/siteConfig.ts` — Availability status, contact email, social links (YouTube, Instagram, LinkedIn, Facebook)
- `src/data/projects.ts` — Selected Work items, categories, thumbnails (`thumbnailUrl`), and videos (`videoUrl`)
- `src/data/story.ts` — Intro copy, personal statements, and timeline milestones
- `src/data/toolkit.ts` — Creative capabilities and frame notes
- `src/data/ideas.ts` — "Things Worth Exploring" entries (supports English & Bangla Unicode)
- `src/components/IntroSection.tsx` — Replace the founder portrait placeholder with Jahid's real photograph or silent loop clip
