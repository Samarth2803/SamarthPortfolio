<div align="center">

<a href="#-quick-start">
  <img src="./docs/assets/banner.svg" alt="Samarth Suresh Powar — Full Stack Developer Portfolio" width="100%" />
</a>

<br />

<p>
  <img src="https://img.shields.io/badge/React-18.3-0F172A?style=for-the-badge&logo=react&logoColor=38BDF8" alt="React 18.3" />
  <img src="https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-A855F7?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion 11" />
  <img src="https://img.shields.io/badge/Lucide_Icons-React-34D399?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide React" />
  <img src="https://img.shields.io/badge/GitHub_API-Live_Sync-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub REST API" />
</p>

<p>
  <a href="https://github.com/Samarth2803">
    <img src="https://img.shields.io/badge/GitHub-Samarth2803-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/samarthpowar28">
    <img src="https://img.shields.io/badge/LinkedIn-samarthpowar28-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:samarthpowar01@gmail.com">
    <img src="https://img.shields.io/badge/Gmail-samarthpowar01%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Gmail" />
  </a>
</p>

<p>
  <a href="#-why-this-portfolio"><strong>Overview</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-mvp-motion--interactive-features"><strong>Motion &amp; UX</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-live-github-projects"><strong>Live Projects</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-architecture"><strong>Architecture</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-quick-start"><strong>Quick Start</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-deployment-vercel"><strong>Deploy</strong></a>
</p>

</div>

---

## ✨ Why This Portfolio?

Most developer portfolios are static templates filled with placeholder projects, fake skill bars, and broken contact forms. **This portfolio is engineered like a real product**:

- **Zero Fake Data** — Projects are fetched **live from the GitHub REST API** (`github.com/Samarth2803`) with real language percentages, stars, forks, update dates, and each repo's actual `docs/assets/banner.svg` thumbnail.
- **Zero Fake Submissions** — The contact form integrates directly with **Formspree** or **EmailJS** and refuses to display fake success messages when unconfigured.
- **Zero Broken Resume Links** — Checks whether `public/resume.pdf` exists as a valid PDF before triggering download, gracefully opening an interactive draft preview modal until uploaded.
- **Tactile Motion, Not Clutter** — 3D spring tilt, cursor spotlights, magnetic buttons, scroll-linked timeline beams, and a keyboard-driven `⌘K` Command Palette — all respecting `prefers-reduced-motion`.

---

## 🚀 MVP Motion & Interactive Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 Command Palette (<code>Ctrl+K</code> / <code>⌘K</code>)</h3>
      Fuzzy-search modal to jump to any section, open any live GitHub repository, toggle Dark/Light mode, or copy the GitHub profile URL — complete with <code>↑↓</code>, <code>Enter</code>, and <code>Esc</code> keyboard navigation.
    </td>
    <td width="50%" valign="top">
      <h3>🧊 3D Tilt &amp; Cursor Spotlight</h3>
      Reusable <code>TiltCard</code> primitive applying spring-physics <code>rotateX</code>/<code>rotateY</code> perspective tilt and a dynamic radial spotlight sheen across the Hero, About, Skills, Projects, and Timeline cards (touch-safe).
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🧲 Magnetic CTAs &amp; Parallax Hero</h3>
      Staggered blur-to-sharp kinetic headline reveal, scroll-linked depth parallax on floating role chips, <code>MagneticButton</code> spring pull on primary CTAs, rotating glowing avatar border, and typing role rotator.
    </td>
    <td width="50%" valign="top">
      <h3>💻 Interactive Developer Console</h3>
      Playable terminal embedded inside the About section. Type commands or click quick chips (<code>help</code>, <code>whoami</code>, <code>skills</code>, <code>projects</code>, <code>experience</code>, <code>theme</code>, <code>github</code>, <code>clear</code>).
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📡 Live GitHub Sync &amp; View Toggle</h3>
      Fetches public non-fork repos + per-repo <code>/languages</code> breakdowns with a 10-minute <code>sessionStorage</code> cache, loading skeletons, retry states, animated language bars, <code>layoutId</code> filter pills, and a <strong>Grid / List view switcher</strong>.
    </td>
    <td width="50%" valign="top">
      <h3>📈 Scroll-Linked Choreography</h3>
      Top spring-driven <code>ScrollProgress</code> rail, progressive glowing timeline beams on Experience &amp; Education (<code>useScroll</code> + <code>useTransform</code>), animated count-up metrics, and a hover-pausable infinite tech marquee.
    </td>
  </tr>
</table>

---

## 💻 Live GitHub Projects

Every repository card in the **Projects** section syncs automatically from [`github.com/Samarth2803`](https://github.com/Samarth2803?tab=repositories). **Live Demo** buttons render *only* when a repository defines a real `homepage` URL.

| Repository | Project Focus | Core Stack | Link |
| :--- | :--- | :--- | :--- |
| **`CyberSecurity`** | **CYBERGLASS** — Cyber Threat Detection & Security Log Analyzer (`RULE-001–004`, multi-format parser, per-IP timelines) | Python · FastAPI · React 18 · SQLAlchemy · PostgreSQL/SQLite · Pytest | [View Repo ↗](https://github.com/Samarth2803/CyberSecurity) |
| **`SignBridge`** | Real-Time Sign Language Dialect Translator (English + मराठी, 21-point hand tracking, 12-frame consensus gate) | Python · FastAPI · MediaPipe · OpenCV · React 18 · Tailwind v4 | [View Repo ↗](https://github.com/Samarth2803/SignBridge) |
| **`Real-Estate`** | AI-Powered Property Discovery & Price Valuation (`Gradient Boosting Regressor`, `R² = 0.9676`, `±6%` bands) | React 18 · Node.js · Express · MongoDB · FastAPI · scikit-learn | [View Repo ↗](https://github.com/Samarth2803/Real-Estate) |
| **`Hospital-Management`** | Full-Stack OPD Appointment & Clinical Portal (Admin, Doctor & Patient roles, 30-min slot scheduler) | React · Vite · Node.js · Express · SQLite (`sql.js`) · JWT | [View Repo ↗](https://github.com/Samarth2803/Hospital-Management) |

> **Future-Proof Prioritization:** Pushing new repositories automatically displays them in the portfolio with inferred category tags. If a repository for *AI Urban Heat Digital Twin & Cooling Optimizer* is added later, `src/utils/repoHelpers.js` automatically prioritizes it to the top.

---

## ⌨️ Interactive Terminal Commands

Try these directly inside the embedded console under **About Me**:

| Command | Action |
| :--- | :--- |
| `help` | Lists all available console commands |
| `whoami` | Displays developer profile summary |
| `skills` | Prints categorized technical toolkit |
| `projects` | Lists live synced GitHub repositories |
| `experience` | Shows Walstar Media cybersecurity internship summary |
| `theme` | Toggles Dark / Light mode live |
| `github` | Opens `https://github.com/Samarth2803` |
| `clear` | Clears console output history |

---

## 🏗️ Architecture

```mermaid
flowchart LR
  subgraph Data["Data & APIs"]
    GH["GitHub REST API<br/>(/repos & /languages)"]
    CFG["portfolioData.js<br/>(Single Source of Truth)"]
  end

  subgraph Hooks["Custom Hooks"]
    UG["useGitHubRepos<br/>(10m cache + retry)"]
    UT["useTheme<br/>(Dark default + LS)"]
    UA["useActiveSection<br/>(Scroll-spy)"]
  end

  subgraph UI["React + Framer Motion UI"]
    NAV["Navbar + CommandPalette (⌘K)"]
    HERO["Hero + ImpactStrip"]
    SEC["About/Terminal · Skills · Experience · Education"]
    PROJ["Projects (Grid/List + Modal)"]
    RES["Resume Preview & Contact (Formspree/EmailJS)"]
  end

  GH --> UG --> PROJ
  UG --> NAV
  CFG --> UI
  UT --> NAV
  UA --> NAV
```

### Folder Structure

```text
SamarthPortfolio/
├── docs/assets/
│   └── banner.svg             # Custom README hero artwork
├── public/
│   └── favicon.svg            # Place resume.pdf here to enable real PDF download
├── legacy/
│   └── static-portfolio.html  # Preserved backup of the original standalone portfolio
├── src/
│   ├── components/
│   │   ├── ScrollProgress.jsx      # Spring-smoothed top progress rail
│   │   ├── TiltCard.jsx            # 3D tilt + radial spotlight wrapper
│   │   ├── MagneticButton.jsx      # Spring magnetic button interaction
│   │   ├── CommandPalette.jsx      # Ctrl+K / ⌘K search & action palette
│   │   ├── InteractiveTerminal.jsx # Playable console widget
│   │   ├── ImpactStrip.jsx         # Animated counters + infinite tech marquee
│   │   ├── CustomCursor.jsx        # Desktop pointer ring (auto-off on touch)
│   │   ├── BackgroundFX.jsx        # Ambient mesh orbs + canvas constellation
│   │   ├── LoadingScreen.jsx       # Crisp boot animation
│   │   ├── Navbar.jsx              # Floating glass nav + theme toggle + ⌘K trigger
│   │   ├── Hero.jsx                # Kinetic headline + parallax tilt profile card
│   │   ├── About.jsx               # Bio + pillars + embedded console
│   │   ├── Skills.jsx              # Filterable 7-category skill cards
│   │   ├── Experience.jsx          # Scroll-linked Walstar Media timeline
│   │   ├── Projects.jsx            # Live GitHub API grid/list + filters
│   │   ├── ProjectModal.jsx        # Architecture & language stats modal
│   │   ├── Education.jsx           # Scroll-linked education timeline
│   │   ├── Resume.jsx              # Smart PDF check + draft preview modal
│   │   ├── Contact.jsx             # Formspree / EmailJS honest delivery form
│   │   ├── Footer.jsx              # Minimal footer & social links
│   │   └── BackToTop.jsx           # Smooth scroll-to-top FAB
│   ├── data/portfolioData.js       # Editable single source of truth
│   ├── hooks/                      # useTheme, useActiveSection, useGitHubRepos
│   ├── utils/repoHelpers.js        # Language math, URL safety, categorization
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── vercel.json
├── tailwind.config.js
└── vite.config.js
```

---

## ⚡ Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Samarth2803/SamarthPortfolio.git
cd SamarthPortfolio

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables for contact form & profile links
cp .env.example .env

# 4. Run development server with hot reload
npm run dev

# 5. Create optimized production build
npm run build

# 6. Preview production build locally
npm run preview
```

---

## 🛠️ Personalization Guide

All editable content lives in **`src/data/portfolioData.js`**:

| What to Update | Where |
| :--- | :--- |
| College name & academic period | `EDUCATION_ITEMS` in `src/data/portfolioData.js` |
| Internship dates & bullet points | `EXPERIENCE_ITEMS` in `src/data/portfolioData.js` |
| Resume PDF file | Drop your file at `public/resume.pdf` |
| LinkedIn URL & Email | Pre-configured in `src/data/portfolioData.js` (overridable via `.env`) |
| Contact form backend | Pick **one** provider below in `.env` |

### Contact Form Delivery (Pick One)

```env
# Option A — Formspree (Recommended)
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id

# Option B — EmailJS (template vars: from_name, reply_to, subject, message)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## ▲ Deployment (Vercel)

1. Go to **[vercel.com/new](https://vercel.com/new)** and import `Samarth2803/SamarthPortfolio`.
2. Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. *(Optional)* Add your `.env` keys under **Project Settings → Environment Variables**.
4. Click **Deploy**. `vercel.json` is pre-configured for SPA rewrites and immutable asset caching.

---

## ♿ Accessibility & Performance

- **Motion-Safe:** Wrapped in `<MotionConfig reducedMotion="user">` with CSS fallbacks disabling marquee, cursor, and transitions when `prefers-reduced-motion` is enabled.
- **Keyboard First:** Full tab focus rings, `Escape` dismissal for modals/drawers, and `Ctrl+K` / `⌘K` palette navigation.
- **Touch-Safe:** Custom cursor and 3D tilt automatically disable on touch devices.
- **Fast Production Bundle:** Vite manual chunk splitting (`vendor`, `motion`, `icons`), anti-flash theme boot script, and 10-minute `sessionStorage` GitHub API caching.

---

<div align="center">
  <p>Crafted by <strong>Samarth Suresh Powar</strong> · B.Tech CSE Student · Cybersecurity Intern at Walstar Media</p>
  <p>
    <a href="https://github.com/Samarth2803"><strong>GitHub</strong></a> &nbsp;&bull;&nbsp;
    <a href="https://www.linkedin.com/in/samarthpowar28"><strong>LinkedIn</strong></a> &nbsp;&bull;&nbsp;
    <a href="mailto:samarthpowar01@gmail.com"><strong>Email</strong></a> &nbsp;&bull;&nbsp;
    <a href="https://github.com/Samarth2803/SamarthPortfolio"><strong>Repository</strong></a>
  </p>
</div>
