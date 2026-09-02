# Personal Portfolio — Azizu Ahmad Rozaki

Single-page portfolio site built with Next.js and Tailwind CSS. It covers my background as a Data Analyst / AI Practitioner: an interactive model simulator, case studies from work and personal projects, technical stack, certificates, publications, and contact info.

Live site: [azizuahmad.my.id](https://www.azizuahmad.my.id)

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for the interactive simulator chart
- [Lucide](https://lucide.dev/) + [react-icons](https://react-icons.github.io/react-icons/) for icons

## Sections

- **Hero** — headline, summary, and quick stats
- **Interactive Demo** — a threshold/sensitivity/volatility simulator built with Recharts, modeled after a real credit-scoring project (uses illustrative data only, not production numbers)
- **Case Studies** — paginated grid of dashboards, models, and pipelines, each with stack tags, measured business impact, and links to GitHub/paper where available
- **Technical Stack** — analytics/BI, ML/AI, and engineering tools, grouped with their logos
- **Certificates** — certification cards with click-to-enlarge images, plus a grid of additional coursework
- **Experience** — work history timeline
- **Publications** — peer-reviewed papers with links
- **Contact** — terminal-styled contact card with a copy-email button and profile links

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # lint
```

Requires Node 20+ (Next.js 15 needs it).

## Project structure

```
app/
  layout.tsx        # root layout, fonts, global metadata
  page.tsx           # assembles all sections
  globals.css        # Tailwind entry + custom tokens (grid background, slider styling)

components/portfolio/
  Navbar.tsx
  Hero.tsx
  Simulator.tsx       # interactive Recharts demo
  CaseStudies.tsx      # paginated case study grid
  TechStack.tsx
  Certificates.tsx     # certificate cards + lightbox
  Experience.tsx
  Publications.tsx
  Contact.tsx
  Footer.tsx
  Reveal.tsx           # scroll-triggered fade-in wrapper

public/
  case-studies/        # case study preview images
  certificates/         # certificate images (main + coursework)
```

Content lives in typed arrays at the top of each component file (`CASE_STUDIES`, `CERTIFICATES`, `PUBLICATIONS`, etc.), so updating copy doesn't require touching any markup.

## Updating content

- **Case studies**: edit the `CASE_STUDIES` array in `components/portfolio/CaseStudies.tsx`. Each entry supports `githubUrl`, `paperUrl`, or `note` (for private/no-link projects), plus an optional `image`.
- **Certificates**: edit `CERTIFICATES` (main cards) and `COURSEWORK` (grid) in `components/portfolio/Certificates.tsx`. Put images in `public/certificates/`.
- **Metadata / SEO**: `app/layout.tsx` holds the site-wide `metadata` object — update `siteUrl` once deployed.

## License

Personal project — feel free to use the structure as a reference for your own portfolio, but please don't reuse the content as-is.
