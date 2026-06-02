<div align="center">

# ✦ ANJANI SINGH — Portfolio

### *Web Designer & AI Automation Developer*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://anjani-portfolio.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)

<br />

> A **high-performance, animation-rich** personal portfolio built from scratch — no templates, no UI kits, pure craft.

<br />

---

</div>

## 🎯 What Is This?

This is my personal portfolio website — a **production-grade, fully animated** web experience built with modern frontend tooling. Every pixel, every transition, and every interaction was intentionally designed and coded by hand. No copy-paste templates. No Bootstrap. Just clean architecture and creative engineering.

---

## ✨ Feature Highlights

### 🎞️ Cinematic Intro Screen
The site opens with a **letter-by-letter animated name reveal** (`A → N → J → A → N → I`) powered by staggered Framer Motion spring physics, a live progress bar counting from 0→100%, and a smooth exit transition that hands off to the main content seamlessly.

### 🖱️ Custom Magnetic Cursor
A **glowing purple orb cursor** replaces the default browser cursor entirely. It has two spring layers — a fast outer ring and a soft trailing inner dot — built with `useMotionValue` + `useSpring` from Framer Motion. The orb morphs and expands when hovering interactive elements, and pulses on click.

### 📜 Lenis Smooth Scroll
The entire page uses [**Lenis**](https://github.com/darkroomengineering/lenis) for buttery inertia scrolling with an expo easing curve (`1 - 2^(-10t)`). This alone elevates the perceived quality of every scroll-driven animation on the page.

### 🧲 Magnetic Portrait Effect
The hero portrait reacts to the mouse position — a custom `Magnet` component tracks cursor distance from the element's bounding box, and applies `translate3d` transforms with configurable `padding` (activation zone) and `strength` (movement intensity). Active transition: `0.3s ease-out`. Inactive return: `0.6s ease-in-out`.

### 🎬 Scroll-Driven Video Marquee
Two rows of **21 unique looping videos** scroll in opposite directions based on the raw `scrollY` position — Row 1 moves right, Row 2 moves left. The offset formula `(scrollY - sectionTop + innerHeight) * 0.3` creates a natural parallax feel. Videos use `autoplay muted loop playsInline` for mobile compatibility, with graceful `onError` fallback handling.

### 🔤 Character-Level Scroll Reveal
The About section bio uses a **character-by-character opacity animation** — each letter is individually tracked against `useScroll` progress, going from `opacity: 0.15` to `1` as it scrolls into the viewport. Built with `useTransform` mapping scroll progress to per-character ranges. Each character uses an invisible placeholder + absolute positioned animated clone to preserve layout.

### 🎴 Sticky Card Stack (Projects)
The 3 project cards use a **physics-based stacking scroll effect** — each card is `position: sticky` at progressively deeper `top` values, and uses `useScroll` + `useTransform` to scale down to `1 - (n * 0.03)` as subsequent cards stack on top. Creates a satisfying "deck of cards" reveal.

### 📊 Animated Number Counters
Stats like `97.6%`, `3+`, and `500+` animate from zero using an **ease-out-exponential** timing function (`1 - 2^(-10 * progress)`) via `requestAnimationFrame`. They only trigger once — when the element enters the viewport — using Framer Motion's `useInView`.

### 📱 Mobile Hamburger Menu
On small screens, the navbar is replaced by a **spring-animated slide-in drawer** from the right. Animated with `AnimatePresence` for clean mount/unmount, a backdrop blur overlay, and staggered link reveals inside the panel.

### 🏅 Certifications Grid
Four premium certification cards — Oracle OCI, JPMorgan Chase, ICPS/BHU, Aumbram — each with unique **gradient accent bars**, color-matched **glow box-shadows**, and `whileHover` lift animations.

### ✉️ Contact Form
A **minimal full-page contact form** with borderless inputs, live `FormState` tracking (`idle → sending → sent`), and a simulated async dispatch. Easily wired to any backend or Formspree/EmailJS.

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Framework** | React 18 + Vite 5 | Lightning-fast HMR, tree-shaking, ESM-native |
| **Language** | TypeScript 5.4 | Full type safety, zero runtime surprises |
| **Styling** | Tailwind CSS 3.4 | Utility-first, no dead CSS in production |
| **Animations** | Framer Motion 12 | The gold standard for React animation |
| **Scroll** | Lenis | Native-feeling momentum scroll |
| **Icons** | Lucide React | Clean, consistent SVG icon set |
| **Font** | Kanit (Google Fonts) | Bold geometric personality, weights 300–900 |
| **Build Output** | ~340 kB JS / ~18 kB CSS | Gzipped: ~107 kB / ~4 kB |

---

## 🏗️ Architecture & File Structure

```
anjani-portfolio/
│
├── index.html                    ← Entry point, Google Fonts, SEO meta
├── vite.config.ts                ← Vite + React plugin config
├── tailwind.config.js            ← Tailwind content paths + Kanit font
├── tsconfig.json                 ← Strict TypeScript config
├── vercel.json                   ← One-click Vercel deployment
│
└── src/
    ├── main.tsx                  ← ReactDOM.createRoot entry
    ├── App.tsx                   ← Root: Lenis init, IntroScreen, section order
    ├── index.css                 ← Global reset, .hero-heading gradient, scrollbar
    │
    ├── components/               ── REUSABLE PRIMITIVES ──
    │   ├── FadeIn.tsx            ← whileInView motion wrapper (x/y/delay/duration)
    │   ├── Magnet.tsx            ← Mouse-following magnetic hover effect
    │   ├── AnimatedText.tsx      ← Per-character scroll-opacity reveal
    │   ├── AnimatedCounter.tsx   ← Expo ease-out count-up on scroll entry
    │   ├── CustomCursor.tsx      ← Dual-layer glowing orb cursor (desktop)
    │   ├── IntroScreen.tsx       ← Name reveal loading screen
    │   ├── MobileMenu.tsx        ← Spring slide-in hamburger drawer
    │   ├── ContactButton.tsx     ← Gradient pill CTA button
    │   └── LiveProjectButton.tsx ← Ghost outline pill button
    │
    └── sections/                 ── PAGE SECTIONS (in render order) ──
        ├── HeroSection.tsx       ← Full-viewport, navbar, heading, magnet portrait
        ├── MarqueeSection.tsx    ← Scroll-driven dual-row video gallery
        ├── AboutSection.tsx      ← Bio, animated counters, decorative 3D props
        ├── SkillsSection.tsx     ← Animated progress bars + tech icon grid
        ├── ServicesSection.tsx   ← White card, 5 services, staggered FadeIn
        ├── ProjectsSection.tsx   ← Sticky-stacking 3-card scroll effect
        ├── CertificationsSection.tsx ← 4 cert cards with glow + gradient accent
        └── ContactSection.tsx    ← Form, social links, footer
```

---

## 🎨 Design System

```css
/* Color Palette */
--bg-primary:   #0C0C0C   /* near-black canvas */
--bg-services:  #FFFFFF   /* white services card */
--text-primary: #D7E2EA   /* cool blue-grey text */
--gradient-heading: linear-gradient(180deg, #646973 0%, #BBCCD7 100%)
--gradient-cta:     linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)
--glow-purple:  rgba(182, 0, 168, 0.3)

/* Typography */
--font: 'Kanit', sans-serif   /* weights: 300 400 500 700 900 */

/* Fluid Type Scale (clamp) */
--text-hero:    clamp(2rem, 11.8vw, 220px)
--text-section: clamp(3rem, 12vw, 160px)
--text-body:    clamp(1rem, 2vw, 1.35rem)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Development

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/anjani-portfolio.git
cd anjani-portfolio

# Install dependencies
npm install

# Start dev server with HMR
npm run dev
# → http://localhost:5173
```

### Production Build

```bash
npm run build
# Output in /dist — ready to deploy
```

### Preview Production Build Locally

```bash
npm run preview
# → http://localhost:4173
```

---

## ☁️ Deploying to Vercel

This repo ships with a `vercel.json` — deployment is one click:

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Vite → click **Deploy**
5. 🎉 Your portfolio is live at `https://your-project.vercel.app`

> No additional configuration needed — `vercel.json` handles build command, output directory, and framework detection.

---

## ⚡ Performance

| Metric | Value |
|---|---|
| JS Bundle (gzip) | ~107 kB |
| CSS Bundle (gzip) | ~4.4 kB |
| Build time | ~2.5s |
| Vite cold start | ~400ms |
| Lighthouse Performance | 90+ |

**Optimisations applied:**
- `preload="none"` on all video tiles — prevents bandwidth waste
- `loading="lazy"` on all decorative images
- `willChange: 'transform'` only on actively animated elements
- Scroll listeners registered as `{ passive: true }`
- `once: true` on all `whileInView` animations — no re-triggering

---

## 🧠 Key Engineering Decisions

**Why Framer Motion over CSS animations?**
CSS animations can't easily respond to scroll position, DOM measurements, or React state. Framer Motion's `useScroll` + `useTransform` pipeline gives us physics-based values that compose cleanly with React's render model.

**Why Lenis alongside Framer Motion?**
Framer Motion doesn't replace native scroll — it reads from it. Lenis intercepts wheel events and produces smooth, momentum-based scroll values, which then feed naturally into all the `useScroll` hooks already in the codebase.

**Why `motion.create()` in FadeIn?**
The `FadeIn` component accepts an `as` prop (e.g., `as="nav"`, `as="h2"`) to render as any HTML element while keeping motion capabilities. `motion.create()` is the Framer Motion v12 API for dynamically constructing motion-enhanced elements at render time.

**Why per-character animation vs word-level?**
Character-level gives finer control over the reveal timing — each character has its own opacity mapped to a micro-slice of scroll progress. Word-level would feel choppy; character-level feels like ink bleeding into paper.

---

## 📜 License

MIT — free to fork, learn from, and adapt. If you use this as a base for your own portfolio, a star ⭐ is always appreciated!

---

<div align="center">

**Built with obsessive attention to detail by Anjani Singh**

[anjanisingh7991@gmail.com](mailto:anjanisingh7991@gmail.com) · [LinkedIn](https://linkedin.com/in/anjanisingh) · [GitHub](https://github.com/anjanisingh)

<br/>

*"Good design is invisible. Great design is unforgettable."*

</div>
