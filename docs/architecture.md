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

## Phase 7R Regression Decisions

- The Vite production build injects preload links for the emitted local Inter 400 and Manrope 700 WOFF2 files. The build fails explicitly if either expected font asset is missing.
- The unconditional profile-image preload was removed from the shared HTML shell because it was unused on case-study routes. The homepage hero image retains high fetch priority.
- On phone layouts, supporting Expertise titles use the full copy width and artwork stacks below. At 320px the feature title also steps down slightly to prevent mid-word wrapping; the tile grid remains one column at 320px and two columns from 375px.
- Route-specific metadata remains client-rendered and demo pages remain `noindex`; no canonical domain, sitemap, server rendering, or production indexing is introduced in this phase.

## Phase 6 Implementation Decisions

- ScrollTrigger registration is centralized in `src/utils/gsap.js`.
- `src/utils/animationConfig.js` centralizes durations, stagger, reveal distance, and easing.
- `useReducedMotion` and `useScrollReveal` provide media-query and scoped reveal support.
- Reusable animation components include `Reveal`, `StaggerReveal`, and `AnimatedBackground`.
- GSAP contexts are reverted by component effects; no continuous animation loop is used.
- Hero and mobile-menu motion remain scoped, short, and GPU-friendly.

## Phase 6B.1 Implementation Decisions

- Tailwind CSS v4 theme tokens in `src/index.css` extend the approved palette and provide semantic materials, responsive type sizes, mono labels, focus, shadow, glow, and motion tokens.
- Shared primitives retain their existing variants and accept optional premium treatments: `PremiumIcon`, `Monogram`, and the extended `Button`, `Card`, `Badge`, and `SectionHeading`.
- The existing section and centralized content architecture is unchanged. Expertise only adopts the shared icon treatment; no new section layout or client content was introduced.
- Navbar identity and link labels continue to come from `src/data/profile.js` and `src/data/navigation.js`. The sticky glass capsule changes only visual state on scroll; resume UI remains hidden unless data provides a local path.
- MobileMenu keeps the existing modal-dialog pattern and adds safe-area-aware full-screen layout, inert exit, close focus, and reduced-motion-aware GSAP entrance with context cleanup.
- Spotlight cards update element-local CSS custom properties with a passive pointer listener, disabled on reduced-motion and hoverless devices, and remove listeners on unmount.
- `/dev/design-system` remains conditionally routed only in development.
- No dependencies or third-party visual assets were added.


## Phase 6B.2 Implementation Decisions

- `Hero` reads the identity, headline accent, and specialization strip from `profile.js`. Shared `Button`, `SocialLinks`, and `PremiumIcon` components supply the controls and icon treatment. The CV action requires a configured local PDF.
- `AnimatedBackground` layers radial lighting, a masked grid, and a translated radial spotlight inside a clipped decorative layer. `useHeroPointer` batches pointer coordinates to one animation frame, caches hero bounds until resize, scroll, or pointer exit, and applies local CSS properties. Portrait displacement is bounded to 8px per axis. Listener and frame cleanup runs on preference changes and unmount.
- `HeroPortrait` reserves a frame independently of image dimensions. It supports source dimensions and alternative text from profile data and falls back to the existing local placeholder if a replacement is missing or fails. `OrbitalGraphics` and the signal graphic render inline SVGs hidden from assistive technology.
- A finite, scoped GSAP timeline overlaps lighting, identity, headline, description, a shallow portrait mask, orbital artwork, and the scroll arrow. The headline and image retain visible pixels during entry, and controls are available immediately. Reduced motion disables the GSAP entrance and pointer effects. Touch devices retain static lighting and the pointer interaction schedules no idle frames.


## Phase 6B.3 Implementation Decisions

- `About`, `Expertise`, and `Tools` keep their existing anchors and consume centralized data. Expertise metadata selects card spans, icon keys, and SVG artwork through finite mappings. Unknown graphic identifiers render a neutral geometric fallback.
- `useSectionTimeline` registers one scoped, one-shot ScrollTrigger for each rendered section that needs animation. Timelines begin on viewport entry and revert with their contexts when reduced-motion preferences change or components unmount. Text remains in semantic markup and visible at rest. The About image mask, SVG strokes, and card transitions do not change layout.
- Expertise uses the shared Card spotlight. Coordinates stay local to each card, touch and coarse pointers skip updates, and reduced-motion users get a static surface. Pointer exit, cancellation, media changes, and unmount reset the effect. Hover translates artwork inside informational cards.
- Tools groups records by category into semantic lists. SVG routes and the central orbit decorate the list. The responsive layout moves the same nodes from two desktop rails to mobile category groups without duplicating DOM content. The neutral icon fallback retains tool names when an asset is absent or fails.


## Phase 6B.4 Implementation Decisions

- `Experience` keeps one ordered list and uses centralized role graphics metadata. `Projects` preserves source order and stable numbering when filtering, choosing the first featured entry in the filtered collection as the lead tile. Shared `Card` spotlight coordinates and a single contextual link per card keep interactions independent of content order.
- `ProjectArtwork` reserves its aspect ratio and handles source changes and failures. The four SVG illustrations are local assets. The shared component serves the showcase, the lazy-loaded case-study route and related project links.
- `useScrollProgress` attaches scoped GSAP ScrollTriggers to the career rail and the case-study reading bar. Both update a CSS value that drives a transform. Route unmount, remount and reduced-motion changes revert the GSAP context. `useSectionTimeline` runs the finite entrances separately from scroll progress.
- Route slugs resolve to keyed case studies and direct visits reuse the existing SEO component. Case-study navigation focuses the main landmark without forcing a jump on browser history traversal. Optional metadata and sections collapse when data is missing. Campaign metrics need verified status and are suppressed for demo projects. A screenshot requires an approved status or explicit approval, valid source, and a non-demo project.


## Phase 6B.5 Implementation Decisions

- Certifications and Education keep their existing anchors and render centralized data in source order. The original inline decorative geometry is separate from the approved-asset slots. Empty section arrays omit their sections.
- Certificate cards use a shared preview surface with reserved dimensions and an image error state. The active preview mounts a native dialog with a unique accessible title. The browser makes the background inert, and the component manages focus, a keyboard loop, body scroll locking, Escape, and cleanup. Approved credential URLs require HTTP(S). Optional certificate PDFs require a local PDF path. Demo cards suppress both.
- Contact shares the existing frame-coalesced spotlight engine with the hero. Contact supplies its own local CSS variables and draws its static orbit under the text and controls. Approved contact values remain in profile data and use context-specific email, phone, URL and PDF validation.
- Navbar, MobileMenu, Hero and Contact share the local PDF rule for resume availability. SocialLinks returns no wrapper when its inputs contain no usable links. The shared footer on the homepage and case studies exposes the profile identity once per brand link and hides the duplicate decorative wordmark from assistive technology. Keyboard back-to-top moves focus to the skip link, and reduced motion uses immediate scroll.

## Phase 6B.6 Implementation Decisions

- A route-content wrapper runs a short GSAP entrance only when `location.pathname` changes. Initial mount, hash-only navigation, and reduced-motion preferences skip the animation. A scoped GSAP context reverts interrupted transitions; focus, history, and scroll handling remain in the existing route logic.
- The project-card arrow reuses `useMagneticInteraction` on a decorative icon wrapper, not on the link target. Pointer listeners and CSS variables are cleaned up on exit and unmount, leaving the 44px link hitbox fixed.
- Expertise uses two columns from 375px through tablet widths and remains one column at 320px. Desktop bento breakpoints and card content are unchanged.
- No dependencies or network assets were added.


## Phase 7T Theme and Build-Base Decisions

- Semantic theme values and translucent RGB channels live in `src/index.css`; Tailwind CSS v4 consumes the same palette through `@theme`. Section CSS, Canvas colors, inline artwork, and local SVG placeholders follow the Wine Red / Ivory / Black client palette.
- The standard Vite build uses `/`; `--mode pages` uses `/Kartik-Malusare-Protfolio/`. `BrowserRouter` derives its basename from `import.meta.env.BASE_URL`, so direct routes and emitted case-study HTML agree with each build mode.
- The existing Hero remains a full-width Canvas section. Canvas uses Wine Red waves and restrained Soft Rose particles; existing pointer, visibility, cleanup, pause, and reduced-motion behavior is preserved.
- No route, demo content, metrics policy, dependency, backend, tracking, or lead-generation behavior was added. Phase 8 and Phase 9 remain on hold.
