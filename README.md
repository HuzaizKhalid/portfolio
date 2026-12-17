# Huzaiz Khalid Qureshi — Academic Portfolio

Personal research portfolio built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.  
Fully static, deploys on Vercel free tier with zero configuration.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:3000)
npm run dev

# 3. Type-check
npx tsc --noEmit

# 4. Lint
npm run lint

# 5. Production build (verify before pushing)
npm run build
npm run start
```

---

## Vercel Deployment

1. Push this folder (`portfolio/`) to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel auto-detects Next.js — no extra settings needed.
4. Click **Deploy**.

Your site will be live at `https://<your-project>.vercel.app`.

> **After deployment:** copy the Vercel URL and update `siteConfig.url` in `data/site.ts`.

---

## Customising Content

**All content lives in one file: [`data/site.ts`](data/site.ts).**  
No component files need to be touched for text or link changes.

---

## Recent Changes (v2 redesign)

- **Premium UI**: Linear/Vercel-style design — large display typography, indigo + cyan accent palette, glassmorphism navbar, dot-grid hero background
- **Split Hero**: Two-column layout with your profile photo, animated stat counters that count up on scroll, Open-to-PhD badge
- **Motion**: framer-motion fade-up on scroll, staggered cards, hover-lift on project cards, stat counters (prefers-reduced-motion respected)
- **Scroll progress bar** at top of page
- **Bento grid** for Research Interests (wide + normal cards)
- **Project cards** with mini SVG chart headers and key-metric badges
- **Open Source** cards with Merged/Open PR status badges
- **Experience** vertical timeline with glowing dot
- **Contact** CTA section with copy-email toast notification and academic references
- **Footer** with back-to-top button
- **Active-section highlighting** in navbar while scrolling
- All text ≥ 14px, body text 15–17px; WCAG AA contrast in both themes

---

## Placeholder Checklist

Replace every item below before sharing or submitting the portfolio:

- [ ] **LinkedIn URL** — `data/site.ts` → `siteConfig.linkedin`  
      Replace `REPLACE_ME` with your LinkedIn profile slug  
      e.g. `https://www.linkedin.com/in/huzaiz-khalid`

- [ ] **Vercel site URL** — `data/site.ts` → `siteConfig.url`  
      Replace `https://huzaiz.vercel.app` with your actual deployed URL  
      (used in sitemap, robots, and Open Graph metadata)

- [ ] **PostgreSQL repo URL** — `data/site.ts` → first entry in `projects[]` → `githubUrl`  
      Replace `REPLACE_REPO_NAME` with the actual GitHub repo slug

- [ ] **Vector Search repo URL** — `data/site.ts` → second entry in `projects[]` → `githubUrl`  
      Replace `REPLACE_REPO_NAME` with the actual GitHub repo slug

- [ ] **Thesis repo/report link** — `data/site.ts` → third entry in `projects[]`  
      Uncomment `githubUrl` and add the link once it is available

- [x] **Profile photo** — already placed at `public/profile.png` ✓  
      Path is configured via `data/site.ts` → `siteConfig.profileImage`

- [ ] **CV PDF** — already placed at `public/Huzaiz_Khalid_Qureshi_CV.pdf` ✓  
      Replace the file if you generate a new version; the filename is set in  
      `data/site.ts` → `siteConfig.cvUrl`

- [ ] **Favicon** (optional) — add a `favicon.ico` or `icon.png` to `app/` to customise the browser tab icon

---

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css        # Tailwind v4 + dark mode tokens
│   ├── layout.tsx         # Root layout: Inter font, SEO metadata, ThemeProvider
│   ├── page.tsx           # Home page — assembles all sections
│   ├── sitemap.ts         # Auto-generated sitemap.xml
│   └── robots.ts          # robots.txt
├── components/
│   ├── BrandIcons.tsx     # Inline SVGs for GitHub / LinkedIn (not in lucide-react v1)
│   ├── Footer.tsx
│   ├── Navbar.tsx         # Sticky nav with dark-mode toggle + mobile menu
│   ├── SectionHeader.tsx
│   ├── ThemeProvider.tsx  # Dark/light context (class-based, localStorage)
│   └── sections/
│       ├── Hero.tsx
│       ├── ResearchInterests.tsx
│       ├── Education.tsx
│       ├── Projects.tsx
│       ├── OpenSource.tsx
│       ├── Experience.tsx
│       ├── Skills.tsx
│       ├── Honors.tsx
│       └── Contact.tsx
├── data/
│   └── site.ts            # ← ALL content lives here
└── public/
    └── Huzaiz_Khalid_Qureshi_CV.pdf
```
