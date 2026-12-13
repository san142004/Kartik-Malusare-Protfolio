# Marketing Portfolio

Kartik Malusare’s [supplied content](docs/client-content.md) is integrated locally. Campaign evidence and final publication approval remain pending. Noindex remains active and deployment is on hold. The [Phase 7T report](docs/phase-7t-report.md) records earlier visual and performance checks.

## Cinematic presentation

The homepage uses CSS perspective and GSAP ScrollTrigger for the dashboard, orbit, depth transitions and timeline. It works without WebGL. Six owner-supplied December webinar results are stored as `reportedResults` in `src/data/projects.js`. The November campaign stays separate. A monogram and themed illustrations stand in for missing photography and campaign screenshots.

Tool SVGs are served locally. The Google Ads, Analytics, Tag Manager, Looker, n8n, OpenAI and TikTok marks come from the Iconify Logos collection (1.2.21). Meta, Canva and Sheets come from Simple Icons (1.2.107). Both collections use CC0. Trademarks belong to their respective owners. Trends uses an illustrative search-trend arrow. The additional logo collections are unnecessary at runtime.

## Project Description

A premium personal portfolio for a Digital Marketing and Performance Marketing professional specializing in Meta Ads and Google Ads.

The website will present skills, experience, projects, case studies, certifications, education, resume access, and approved professional links. It is not an agency or lead-generation website.

## Planned Technology Stack

- React.js
- Vite
- JavaScript and JSX
- Tailwind CSS v4
- React Router DOM
- GSAP and ScrollTrigger
- Lucide React
- Recharts only if needed
- Vercel

## Design Theme

- Wine Red: `#722F37`
- Ivory: `#F5F0E6`
- Black: `#191716`
- Supporting Deep Wine, Rose Wine, Soft Rose, Deep Black, Charcoal, Muted Ivory, Soft Ivory, and Warm Border tokens are documented in `docs/design.md` and `docs/theme-migration-report.md`.

## Planned Features

- Responsive portfolio sections.
- Sticky active-section navigation.
- Professional profile and resume access.
- Core expertise and tools.
- Experience timeline.
- Filterable project cards.
- Individual case study pages.
- Certifications and education.
- Professional contact and social links.
- Custom 404 page.
- Subtle GSAP motion.

## Current Development Phase

**Phase 7T - Client-approved Luxury Theme Migration: Implemented with documented browser limitations**

**Phase 7R - Final Regression and Responsive Quality Pass: Completed with documented limitations**

**Phase 7 - Responsive, Accessibility, Performance, and SEO: Completed**

**Phase 6B.1 - Premium Creative Design System and Navigation: Implemented**

**Phase 6B.2 - Cinematic Hero Experience: Completed**

**Phase 6B.3 - Editorial About, Expertise Bento Grid, and Tools Ecosystem: Completed**

**Phase 6B.4 - Professional Journey, Selected Work, and Editorial Case Studies: Completed**

**Phase 6B.5 - Credential Gallery, Editorial Education, Cinematic Contact, and Signature Footer: Completed**

**Phase 6B.6 - Advanced Motion, Transitions, and Final Creative Polish: Completed**

Phase 8 is partially complete. Phase 9 remains on hold.

## Documentation

- [Product Requirements](docs/PRD.md)
- [Architecture](docs/architecture.md)
- [Design System](docs/design.md)
- [Project Rules](docs/rules.md)
- [Development Tasks](docs/tasks.md)
- [Client Content Brief](docs/client-content.md)
- [Coding Instructions](AGENTS.md)

## Setup Instructions

Latest QA runtime:

- Node.js 26.13.0
- npm 12.2.1

Run the project:

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test
npm run test:watch
npm run preview
```

If `npm run dev` reports that `vite` is not recognized, install the project dependencies from this repository directory with `npm install`, then run `npm run dev` again.

The development server uses port 5173. The preview server uses port 4173.

Open `http://localhost:5173/dev/design-system` only during development.

See the [Phase 6B redesign](docs/phase-6b-redesign.md), [Phase 7R report](docs/phase-7r-report.md), and [Phase 7T theme migration report](docs/theme-migration-report.md) for historical implementation details, verification, and visual evidence.

## Deployment Plan

The final Vite build is planned for deployment on Vercel. SPA route rewrites and client-rendered SEO limitations must be handled during implementation and deployment.

The optional GitHub Pages workflow builds with the repository subpath and emits static case-study entry files. For it to publish the built site (rather than the raw source branch), set **Settings > Pages > Build and deployment > Source** to **GitHub Actions**, then run **Deploy portfolio to GitHub Pages** from the Actions tab on `main`.

### GitHub Pages preview

Run `npm run build -- --mode pages`, then `npm run preview -- --mode pages`. Open the repository-prefixed URL printed by Vite. This build uses the Pages subpath and includes static entry files for direct visits to the case studies.

The **Deploy portfolio to GitHub Pages** workflow runs only when manually dispatched from `main`. After deployment is approved, select **GitHub Actions** as the repository's Pages publishing source and run the workflow. The demo robots metadata is included in each built entry.
