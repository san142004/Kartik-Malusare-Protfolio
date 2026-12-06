# Technical Architecture

## Technology Stack

- React.js
- Vite
- JavaScript and JSX
- Tailwind CSS v4
- React Router DOM
- GSAP and GSAP ScrollTrigger
- Lucide React
- Recharts only if metrics require a chart
- Git and GitHub
- Vercel

No backend, database, authentication, or server-side application layer is planned.

## Technical Decisions

- Use a component-based React architecture.
- Keep content in centralized JavaScript data modules.
- Keep reusable UI primitives separate from page-specific sections.
- Use mobile-first CSS and Tailwind utilities.
- Use semantic routes and direct-navigation-safe SPA configuration.
- Add dependencies only when a requirement justifies them.
- Prefer local assets and optimized image formats.
- Preserve the portfolio as a static frontend deployment.

## Planned Folder Structure

```text
marketing-portfolio/
  public/
    images/
      profile/
      projects/
      certificates/
      tools/
    resume/
    favicon.svg

  src/
    assets/

    components/
      layout/
        Navbar.jsx
        Footer.jsx
      sections/
        Hero.jsx
        About.jsx
        Expertise.jsx
        Tools.jsx
        Experience.jsx
        Projects.jsx
        Certifications.jsx
        Education.jsx
        Contact.jsx
      ui/
        Button.jsx
        Container.jsx
        SectionHeading.jsx
        Card.jsx
        Badge.jsx
        SocialLinks.jsx
      animations/

    pages/
      Home.jsx
      ProjectDetails.jsx
      NotFound.jsx

    data/
      profile.js
      expertise.js
      tools.js
      experience.js
      projects.js
      certifications.js
      education.js
      navigation.js

    hooks/
    utils/
    App.jsx
    main.jsx
    index.css

  docs/
    PRD.md
    architecture.md
    design.md
    rules.md
    tasks.md
    client-content.md

  AGENTS.md
  README.md
  .gitignore
```

Future configuration: `package.json`, `vite.config.js`, `index.html`, and `vercel.json`.

## Component Architecture

- Layout components define global structure.
- Section components assemble the home page.
- UI components provide reusable buttons, containers, headings, cards, badges, and social links.
- Pages define route-level composition.
- Animation utilities or hooks encapsulate GSAP behavior.
- Data modules supply content and are not responsible for rendering markup.

## Data Architecture

- `profile.js`: identity, headline, biography, image, email, location, social links, resume path.
- `expertise.js`: id, title, description, icon identifier.
- `tools.js`: id, tool name, logo path, category.
- `experience.js`: id, company, designation, dates, responsibilities, achievements.
- `projects.js`: id, slug, title, category, thumbnail, descriptions, objectives, role, platforms, strategy, execution, results, metrics, screenshots, learnings, demo flag.
- `certifications.js`: id, title, issuer, issue date, expiration date, image, credential URL.
- `education.js`: id, qualification, institution, duration, description.
- `navigation.js`: section and footer navigation entries.

Every demo/candidate record must have a clear dummy or demo indicator until replaced with approved client content.

## Routing Strategy

React Router DOM will define `/`, `/projects/:slug`, and a wildcard route. Project lookup should occur from centralized data and redirect or render a not-found state for unknown slugs. Browser history and direct navigation must remain valid.

## Animation Architecture

GSAP and ScrollTrigger should be used through small reusable hooks or utilities. Instances and listeners must be cleaned up on unmount. Reduced-motion preferences must disable or materially simplify animations.

## Asset Management

- Use local assets from `public/images` and `public/resume`.
- Prefer WebP or AVIF for photographs and artwork.
- Preserve original aspect ratios and set width/height attributes.
- Lazy-load below-the-fold images.
- Keep placeholders generic and unambiguous.
- Do not download external images during Phase 0.

## Deployment Architecture

Vercel will serve the Vite production build. A `vercel.json` rewrite will route unknown paths to `index.html` in the deployment phase. Static metadata, sitemap, and robots configuration will be evaluated for the complete build.

## SPA SEO Limitations

A client-rendered React SPA supplies only one initial HTML shell unless prerendered or server-rendered. Individual case study metadata may not be visible to crawlers that do not execute JavaScript. After implementation, evaluate prerendering or an equivalent static route output if case study SEO is required.

## Phase 1 Implementation Decisions

- Vite 6.4.6, React 19.3.1, React Router DOM 7.18.7, Tailwind CSS 4.3.5, GSAP 3.15.1, and Lucide React 0.468.0 are installed.
- Manrope and Inter are bundled locally through Fontsource packages.
- Tailwind v4 uses the Vite plugin and CSS-first `@theme` configuration.
- Vitest 2.1.9 and React Testing Library 16.3.3 provide the test foundation.
- The design-system module is lazily loaded only in development and is excluded from the production bundle.
- The application is initialized in the existing project root; Phase 0 documentation remains preserved.

## Phase 2 Implementation Decisions

- `Navbar` and `MobileMenu` provide the sticky navigation shell.
- `useActiveSection` uses IntersectionObserver and hash updates for implemented sections.
- `Hero` and `About` are route-level section components composed by `Home`.
- GSAP context cleanup and reduced-motion checks are scoped to section components.
- Mobile navigation uses a modal-style overlay with Escape dismissal, focus trapping, and desktop close behavior.

## Phase 3 Implementation Decisions

- Expertise, Tools, and Experience sections consume centralized demo data only.
- Expertise icons use a fixed Lucide icon map; unknown identifiers fall back to Target.
- Tool images use the neutral local placeholder SVG under `public/images/tools/` and switch to an icon fallback on image failure.
- Experience entries use semantic ordered-list markup and reverse chronological sorting.
- Tools is observed for navigation but remains grouped under the active Expertise navigation item.

## Phase 4 Implementation Decisions

- Project and case-study content remains in `src/data/projects.js`.
- Project cards and category filters are route-independent React components.
- `/projects/:slug` resolves centralized demo projects and falls back to the custom 404 experience.
- Case-study metadata updates the document title and restores the homepage title on route cleanup.
- Gallery, metrics, and optional project fields remain hidden or neutral until verified client content exists.

## Phase 5 Implementation Decisions

- Certifications, education, contact, and footer content remain centralized in data modules or profile data.
- Certificate previews use the native HTML dialog element with Escape handling, focus restoration, and scroll locking.
- The Footer is rendered explicitly by the homepage and valid case-study page.
- Resume and contact links remain unavailable until an approved local resume or approved profile values exist.

## Phase 7 Implementation Decisions

- Playwright runs against the production preview in Chromium, Firefox, and WebKit.
- Axe scans use the relevant WCAG 2.0, 2.1, and 2.2 A/AA tags.
- Latin-only Inter and Manrope imports reduce unused font subset output.
- ProjectDetails is a lazy route chunk.
- Demo pages use noindex metadata and disallow robots directives.
- SEO metadata is managed in a small React component without an SEO library.
- Person structured data remains disabled until real approved identity and URL fields exist.
- Vercel SPA rewrites and security headers are prepared in `vercel.json`; hosting activation requires deployment.

## Phase 6 Implementation Decisions

- ScrollTrigger registration is centralized in `src/utils/gsap.js`.
- `src/utils/animationConfig.js` centralizes durations, stagger, reveal distance, and easing.
- `useReducedMotion` and `useScrollReveal` provide media-query and scoped reveal support.
- Reusable animation components include `Reveal`, `StaggerReveal`, and `AnimatedBackground`.
- GSAP contexts are reverted by component effects; no continuous animation loop is used.
- Hero and mobile-menu motion remain scoped, short, and GPU-friendly.
