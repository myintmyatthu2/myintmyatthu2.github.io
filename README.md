# Myint Myat Thu — DevOps & Systems Portfolio

A personal portfolio for **Myint Myat Thu**, a Computer Science graduate and aspiring DevOps / Systems Engineer. The site is a fast, accessible single-page React app with a dark-first design, a light theme, scroll animations, and a certificate gallery with an accessible lightbox.

The content is intentionally honest: the 100-day Yoma Bank internship is presented as a completed internship — not a full-time engineering role — and no internal systems, customer data, metrics, or confidential details are included. It records the independently delivered end-to-end project supplied by the site owner (development → online → production, with a Kubernetes focus) without adding scope or results that were not provided.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first theme tokens) |
| Icons | lucide-react + small inline brand SVGs |
| Fonts | Inter, Space Grotesk, JetBrains Mono (self-hosted via Fontsource) |
| CI / CD | GitHub Actions |
| Container | Multi-stage Docker build served by nginx |

## Features

- Dark charcoal/navy design with cyan/blue accents and an optional light theme (persisted in `localStorage`).
- Responsive layout verified at 390 px, 768 px, and 1440 px with no horizontal overflow.
- Accessible navigation with skip link, keyboard-friendly mobile menu, scroll-spy active section, and `aria-current`.
- Scroll reveals that respect `prefers-reduced-motion`, with a no-JS fallback in `index.html`.
- Certificate gallery using a native `<dialog>` (Escape / backdrop close, scroll lock, descriptive alt text).
- SEO metadata, Open Graph / Twitter tags, JSON-LD `Person` schema, `robots.txt`, and a favicon.
- Honest project cards: repository/demo buttons stay disabled until real URLs are configured.
- Production build served with gzip, security headers, and immutable asset caching via nginx.

## Getting started

Requirements: **Node.js 22 LTS or newer** and npm.

```bash
npm ci          # or: npm install
npm run dev     # http://localhost:5173
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run typecheck` | Type-check the project without emitting |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Serve the production build locally (default port 4173) |

```bash
npm run build
npm run preview
```

## Docker

The multi-stage `Dockerfile` builds with Node and serves the static output with nginx. `nginx.conf` adds SPA fallback, gzip, security headers, and long-lived caching for hashed assets.

```bash
docker build -t mmt-portfolio .
docker run --rm -p 8080:80 mmt-portfolio
# open http://localhost:8080
```

The image includes a health check against `http://127.0.0.1/`.

## Deployment (GitHub Pages)

Two workflows are included:

- **`.github/workflows/ci.yml`** — runs `npm run typecheck` and `npm run build` on every push to `main` and on pull requests, and uploads the `dist/` artifact for 7 days.
- **`.github/workflows/deploy.yml`** — builds the site and deploys it to GitHub Pages on every push to `main` (or manually via *Run workflow*).

To publish to `https://myintmyatthu2.github.io/`:

1. Create the repository with the exact name `myintmyatthu2.github.io` and push this project to its `main` branch. GitHub user sites require the repository name to match `<user>.github.io`.
2. Open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the *Deploy to GitHub Pages* workflow manually).
4. The deployment URL appears in the workflow run and in the Pages settings.

`vite.config.ts` sets `base: "./"`, so the build also works from a project subpath such as `https://<user>.github.io/<repo>/` without extra configuration.

> A workflow file being present does not mean the site is deployed. Confirm the Actions run succeeds before sharing the URL.

## Project structure

```
.
├── .github/workflows/      # CI + GitHub Pages deployment
├── public/                 # favicon, robots.txt, resume.pdf
├── src/
│   ├── assets/             # portrait, internship, prize, and certificate photos
│   ├── components/         # page sections, nav, gallery, shared UI
│   ├── data/               # profile, skills, projects, certificates
│   ├── hooks/              # theme hook
│   ├── lib/                # class-name helper
│   ├── index.css           # theme tokens, base styles, utilities
│   └── main.tsx
├── Dockerfile
├── nginx.conf
├── index.html              # metadata, early theme script, JSON-LD
└── vite.config.ts
```

Most content lives in three files:

- `src/data/profile.ts` — contact details, social links, internship, education, navigation.
- `src/data/portfolio.ts` — skills, projects, certifications, achievements, learning journey.
- `src/data/certificates.ts` — certificate metadata and image imports.

## Before publishing — checklist

- [ ] **Review `public/resume.pdf`.** It is generated from this portfolio's verified content; replace it with your own formatted resume if you prefer a different layout.
- [ ] **Keep canonical / Open Graph URLs current** in `index.html` (currently `https://myintmyatthu2.github.io/`). Update them if the site moves to a custom domain. Add an `og:image` if you want rich social previews.
- [ ] **Add real project URLs** in `src/data/portfolio.ts` (`repo` / `demo`). Leave `demo` empty unless a working demo exists — empty values render an honest "link pending" state.
- [ ] **Add verified certificate links** in `src/data/portfolio.ts` (`url`) to show "Verify credential" actions.
- [ ] **Verify the remaining achievement detail** (year and exact wording for the "Top 20 APTYPS" result). The two university project prizes are stated as won and are no longer marked unverified.
- [ ] Confirm the certificate dates, issuers, and credential IDs in `src/data/certificates.ts`.
- [ ] Check the phone number and email are correct and safe to publish. The displayed email is appended with `.com` (`myintmyatthuoxygen200373mk@gmail.com`) and the LinkedIn URL uses the cleaned canonical form without tracking parameters.

## Accuracy and content notes

- The internship is described as a **completed 100-day DevOps internship** at Yoma Bank Head Office where Myint independently handled an end-to-end project — development, going online, and production deployment — with **Kubernetes as the main focus**. Internal systems, customer data, and project-specific metrics are deliberately omitted.
- Skill levels are split into **Hands-on**, **Familiar**, and **Learning** so recruiters can see the difference between lab/project use and active study.
- Project previews are clearly labeled illustrations, not screenshots of production systems.
- No analytics, tracking scripts, or third-party API calls are included; fonts are bundled locally. External links use `rel="noopener noreferrer"`.

## Accessibility

Semantic landmarks and headings, a skip-to-content link, visible focus states, `aria-current` navigation, keyboard-dismissable mobile menu and certificate dialog, reduced-motion support, and descriptive alt text for the portrait and certificates.

## License

Personal project by Myint Myat Thu. The MIT license is set in `package.json`; content and photographs are personal and not intended for reuse.
