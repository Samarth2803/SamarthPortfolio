# Samarth Suresh Powar — Developer Portfolio

A modern, responsive, glassmorphism developer portfolio built with **React 18**, **Vite 6**, **Tailwind CSS 3**, **Framer Motion**, and **Lucide React**, integrated live with the **GitHub REST API**.

> The previous standalone HTML portfolio is preserved safely in [`legacy/static-portfolio.html`](./legacy/static-portfolio.html).

---

## Features

- **Dark Mode Default + Light Mode Toggle** (persisted in `localStorage`)
- **Glassmorphism & Gradient Design System** (purple, blue, and cyan accents)
- **Live GitHub REST API Integration** (`https://api.github.com/users/Samarth2803/repos`) with:
  - Automatic language percentage breakdowns from `/languages`
  - Real repository `docs/assets/banner.svg` thumbnails (with graceful fallbacks)
  - Category filters: `All Projects`, `Web Development`, `Python`, `AI/ML`, `Cybersecurity`
  - Loading skeletons, rate-limit/error states, retry button, and 10-minute session cache
  - Live Demo button shown **only** when a repository has a real `homepage` URL
- **Interactive UI Polish**: Typing role rotator, desktop custom cursor, particle constellation canvas, Framer Motion scroll reveals, active navigation scroll-spy, boot loader, back-to-top button, and full keyboard accessibility (`Escape` closes modals & drawers)
- **Resume Section**: In-app preview modal + smart PDF download check (`public/resume.pdf`)
- **Honest Contact Form**: Ready for **Formspree** or **EmailJS** — never fakes successful submissions when unconfigured

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template for contact form & links
cp .env.example .env

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Customization Guide

All editable profile info lives in **`src/data/portfolioData.js`**:

1. **Education placeholders**: Replace `[Your College / University Name — Editable]` and `[Academic Period, e.g., 2023 – 2027]` in `EDUCATION_ITEMS`.
2. **Experience dates**: Update `period` and bullet points in `EXPERIENCE_ITEMS`.
3. **LinkedIn & Email**: Set `VITE_LINKEDIN_URL` and `VITE_CONTACT_EMAIL` in `.env` (or directly in `PROFILE`).
4. **Resume PDF**: Drop your official PDF into `public/resume.pdf`. The Download button automatically detects and serves it.
5. **Real Project Priority**: Repositories are fetched live from GitHub. If you later push a repository named for *AI Urban Heat Digital Twin & Cooling Optimizer*, `src/utils/repoHelpers.js` automatically prioritizes and categorizes it!

---

## Contact Form Integration (Pick One)

Copy `.env.example` to `.env` and fill in **one** provider:

### Option A: Formspree (Recommended)
1. Create a free form at [https://formspree.io](https://formspree.io).
2. Add your endpoint to `.env`:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```

### Option B: EmailJS
1. Create a service and template at [https://www.emailjs.com](https://www.emailjs.com) expecting `from_name`, `reply_to`, `subject`, and `message`.
2. Add your credentials to `.env`:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

---

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [https://vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Under **Environment Variables**, add any optional values from `.env.example` (`VITE_FORMSPREE_ENDPOINT`, `VITE_LINKEDIN_URL`, `VITE_CONTACT_EMAIL`, etc.).
5. Click **Deploy**. `vercel.json` is already included for clean SPA routing and asset caching.

---

## Project Structure

```text
├── index.html
├── public/
│   └── favicon.svg          # Place resume.pdf here when ready
├── legacy/
│   └── static-portfolio.html
├── src/
│   ├── components/          # Reusable UI sections & modals
│   ├── data/
│   │   └── portfolioData.js # Editable profile, skills, experience & education
│   ├── hooks/               # useTheme, useActiveSection, useGitHubRepos
│   ├── utils/
│   │   └── repoHelpers.js   # Safe URL checks, language stats, category filters
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── vercel.json
└── vite.config.js
```
