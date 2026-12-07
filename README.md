# Marketing Portfolio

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

- Midnight Navy: `#101C2C`
- Teal: `#16B8A6`
- Warm Ivory: `#F3EBDD`
- Supporting dark, ivory, white, muted, and border tones documented in `docs/design.md`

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

**Phase 7 - Responsive, Accessibility, Performance, and SEO: Completed**

**Phase 6B.1 - Premium Creative Design System and Navigation: Implemented**

**Phase 6B.2 - Cinematic Hero Experience: Completed**

**Phase 6B.3 - Editorial About, Expertise Bento Grid, and Tools Ecosystem: Completed**

**Phase 6B.4 - Professional Journey, Selected Work, and Editorial Case Studies: Completed**

**Phase 6B.5 - Credential Gallery, Editorial Education, Cinematic Contact, and Signature Footer: Completed**

**Phase 6B.6 - Advanced Motion, Transitions, and Final Creative Polish: Completed**

Phase 8 and Phase 9 are pending.

## Documentation

- [Product Requirements](docs/PRD.md)
- [Architecture](docs/architecture.md)
- [Design System](docs/design.md)
- [Project Rules](docs/rules.md)
- [Development Tasks](docs/tasks.md)
- [Client Content Brief](docs/client-content.md)
- [Coding Instructions](AGENTS.md)

## Setup Instructions

Installed runtime:

- Node.js 24.18.0
- npm 12.2.0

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

The development server uses port 5173. The preview server uses port 4173.

Open `http://localhost:5173/dev/design-system` only during development.

See the [Phase 6B redesign](docs/phase-6b-redesign.md) for implementation details, verification, and screenshot comparisons. Phase 7R remains pending and was not part of Phase 6B.6.

## Deployment Plan

The final Vite build is planned for deployment on Vercel. SPA route rewrites and client-rendered SEO limitations must be handled during implementation and deployment.
