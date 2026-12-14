# Development Task Plan

## Current Project Status

### Phase 8 compact certification timeline — 15 December 2026

- [x] Replaced the standalone Udemy layout with the third timeline entry immediately after Professional Learning. The only credential action is the Udemy link. Removed the preview and PDF copies from public assets. The original PDF remains in Downloads.
- [x] Production build, ESLint and 39 targeted unit tests passed. Chromium verified order, aligned nodes, matching learning and certification card widths at 320, 375, 768, 1024 and 1440 px, and the keyboard-operated new-tab link. No pending content decisions. Deployment remains pending.

### Phase 8 Udemy course — 15 December 2026

- [x] Added Professional Certifications under Experience & Learning. Matched the course details to the supplied PDF, rendered the full page for preview and preserved the original download. The credential is a Udemy Certificate of Completion.
- [x] ESLint, 107 unit tests, production and GitHub Pages builds passed. Five targeted Chromium checks passed across runs, including eight widths, short landscape, keyboard focus, accessibility, new-tab URL and byte-identical PDF download. Udemy returned HTTP 200 in a separate request. The Pages copy matches the original SHA-256. No type-check script is configured.
- [x] Fixed the LinkedIn contact row's accessible name and isolated the empty social links test from live profile data.
- [ ] Deployment is pending. No outstanding credential content decisions.

### LinkedIn contact update — 15 December 2026

- [x] Added the supplied LinkedIn profile to the contact card and shared footer without tracking parameters. All 19 closing and Phase 5 tests passed. No new pending decisions.

### Phase 8 Azurro’s awareness campaign — 15 December 2026

- [x] ESLint and all 107 unit tests passed. The Pages build generated all three direct route entries. Chromium gallery tests passed on all three routes with browser-only fixtures for zoom, keyboard navigation, simulated swipe and focus return. No separate type-check script is configured.

- [x] Added the emerald campaign card, filter and case study at `/campaigns/azurro-brand-awareness`. Reused the comparison, budget distribution, navigation and lightbox for three campaigns.
- [x] Used only 20 November – 3 December 2026 in totals. The earlier 27 October – 25 November report overlaps and is shown separately. Combined spend is ₹10,045.17 and impressions are 546,114. Awareness reach is 411,564. Calculated frequency is 1.12 and CPM is ₹2.70.
- [x] Production build passed. Chromium checks passed for three campaign routes, refreshes, keyboard navigation, chart values and layouts at 375, 768 and 1440 px.
- [ ] Only the text brief arrived. Both evidence cards are placeholders. Redact IDs, business and account information, browser details and any private information before adding approved copies under `public/images/campaigns/azurro-brand-awareness/`. Register them in the Azurro’s screenshots array in `src/data/campaigns.js` using the types `Campaign Performance Report` and `Earlier Performance Overview`, with src, alt and approved status. The original November webinar verification remains open.

### Phase 8 campaign comparison and evidence update — 15 December 2026

- [x] All 10 targeted Chromium checks passed across runs. Coverage included both CTAs and refreshes, comparison values, mobile axe scans, reduced motion, navigation, console errors, and keyboard and simulated swipe controls with browser-only images. Fixed a moving link target by applying tilt to the result panel. Rebuilt and reran both pointer checks successfully.

- [x] Added blue and violet campaign cards, separate outcome counts, seven KPIs per case study, a five-metric comparison, and a budget donut. Reach is never summed.
- [x] Removed the homepage evidence block on request and retained five screenshot categories per case study. The fullscreen gallery supports zoom, keyboard controls, previous and next images, and swipe gestures.
- [x] ESLint passed. All 106 Vitest tests passed. The production build and Pages build passed with both campaign HTML entries. This JavaScript project has no configured type-check command.
- [ ] Verify the November estimates and CPM. The supplied ₹150.29 is shown with a note because ₹6,090.30 divided by 40,529 impressions times 1,000 rounds to ₹150.27.
- [ ] Original platform screenshots are pending. The case studies show labeled placeholders. Only add approved, redacted assets to the public folder.

#### Adding campaign evidence

1. Put original screenshots in `public/images/campaigns/webinar-lead-generation/` or `public/images/campaigns/webinar-payment/`. Use unique filenames.
2. In `src/data/campaigns.js`, add a `screenshots` array after the matching project spread. Give each image a `type` from `screenshotTypes`, a root-relative `src` starting with `/images/campaigns/`, descriptive `alt` text and `approvalStatus: 'approved'`. Multiple images can share a category.

### Phase 8 campaign portfolio update

- [x] All six additional Chromium showcase checks passed across runs. Two needed updated scroll and pointer targets for the new layout. A repeat unit run timed out loading the development preview under concurrent browser load. All 14 component and campaign tests passed on an isolated rerun.

- [x] Replaced the homepage showcase with two campaign cards, outcome filters, animated totals and links to both campaign reports. Retained the original project URLs.
- [x] Added responsive spend and impression charts, interactive KPI explanations, campaign navigation and an accessible screenshot dialog. Each campaign has its own folder under `public/images/campaigns/`.
- [x] Production and GitHub Pages builds passed. Both campaign HTML entries were generated for Pages. ESLint and 106 Vitest tests passed. No type-check script is configured.
- [x] Chromium campaign tests passed at 375, 768 and 1440 px, including keyboard navigation, console checks, reduced motion, mobile axe scans and a separate lightbox test with a browser-only fixture.
- [ ] Verify November spend, impressions and cost per result against the original report before publication. Combined spend and impression totals include those estimates. Payment events do not confirm purchases or revenue.
- [ ] Obtain approved, redacted screenshots. Add each image to its campaign folder and reference it in the campaign screenshots array with a matching screenshot type, src, alt and approvalStatus of approved. The site displays placeholders in the meantime.

- Phase 8 content integration is in progress using the owner-supplied PDF. Phase 9 remains on hold. The Phase 7T mobile performance issue remains open.
- Phase 0 status: Completed
- Application implementation: Phase 7 complete
- Phase 1 status: Completed
- Phase 1: Completed
- Phase 2 status: Completed
- Phase 2: Completed
- Phase 3 status: Completed
- Phase 3: Completed
- Phase 4 status: Completed
- Phase 4: Completed
- Phase 5 status: Completed
- Phase 5: Completed
- Phase 6 status: Completed
- Phase 6: Completed
- Phase 7 status: Completed
- Phase 7: Completed
- Phase 7R status: Completed with documented limitations
- Phase 8: Supplied content integrated locally, pending evidence and final approval
- Phase 9: ON HOLD

### About portrait follow-up - 14 December 2026

- [x] Switched About to the supplied formal portrait (1086 × 1448), updated alt text and adjusted the crop to preserve headroom.
- [x] Production build and all 10 editorial tests passed. Browser crop review remains pending.

- [x] Added the supplied Kartik profile photograph to the About section.
- [x] Recorded the portrait source, description and intrinsic dimensions in centralized profile data.
- [x] Preserved the neutral placeholder fallback and broken-image behavior.
- [ ] Final portrait crop, alt-text approval and profile publication approval remain pending.

### Cinematic portfolio redesign

- Chromium passed 29 browser tests, including automated accessibility checks. Two certificate dialog tests were skipped because there are no published credentials.

- Applied the requested navy, teal and violet theme, scroll-driven CSS 3D dashboard, interactive tool orbit, timeline and contact effects. Kept the navbar in normal page flow and retained reduced-motion support. No WebGL dependency is required.
- The new brief supersedes the previous palette and approves six reported figures for the 6 December webinar only. November remains separate. The figures have not been independently verified.
- Production and Pages builds, lint and all 103 unit tests passed. Checked the Pages subpath, both case studies, camera reversal, final counters and responsive layouts from 320 to 1920 pixels. Local captures are in `reports/cinematic/`.
- Pending assets include the portrait, campaign screenshots and credentials. Retained the KM monogram and illustrations. Mobile frame rate remains unverified. No deployment was performed.
- GitHub Pages deployment fix: enabled automatic `push` triggers on `main` in `.github/workflows/pages.yml` alongside `workflow_dispatch`, and added `404.html` emission in `vite.config.js` for `--mode pages`. Lint, 103 unit tests, and `--mode pages` build passed.
- Toolkit update: replaced Canva with CapCut and TikTok Ads with LinkedIn Ads using local SVG assets (`capcut.svg`, `linkedin.svg`), and switched `ToolOrbit` rings to continuous GSAP rotation with IntersectionObserver, visibilitychange, hover/focus pause, and reduced-motion support. Lint, 104 unit tests, root and `--mode pages` builds, and 4 Chromium editorial e2e checks passed.
- Content & learning-track update: applied updated toolkit descriptions and skill levels in `src/data/tools.js` (`Fundamentals`, `Junior Level`, `Fundamental Knowledge`, `Learning in Progress`, `Basic Video Editing`, `Beginner / Exploring`), removed lazy-load delay on `ToolOrbit` icons, and added structured learning tracks (`01. Paid Advertising — Meta Ads`, `02. Search Advertising — Google Ads`, `03. AI & Marketing Automation`) in `src/data/experience.js` and `Experience.jsx`. Lint, 104 unit tests, `--mode pages` build, and 10 Chromium editorial/showcase Playwright checks passed.

## Phase 0 - Planning and Documentation

### Objectives

- [x] Define project scope and requirements.
- [x] Define technical architecture and folder structure.
- [x] Define design and accessibility rules.
- [x] Define coding and phase-completion standards.
- [x] Document all client-content requirements.

### Implementation Tasks

- [x] Create `docs/PRD.md`.
- [x] Create `docs/architecture.md`.
- [x] Create `docs/design.md`.
- [x] Create `docs/rules.md`.
- [x] Create `docs/tasks.md`.
- [x] Create `docs/client-content.md`.
- [x] Create `AGENTS.md`.
- [x] Create `README.md`.
- [x] Create `.gitignore`.
- [x] Verify consistency across documentation.

### Testing Checklist

- [x] Confirm all nine required files exist.
- [x] Confirm no React/Vite application files were introduced.
- [x] Confirm no package manifest or dependencies were added.
- [x] Confirm no application CSS or components were created.
- [x] Confirm no external assets were downloaded.
- [x] Confirm out-of-scope features are documented and excluded.

### Acceptance Criteria

- [x] Documentation is complete and consistent.
- [x] Approved stack and palette are documented.
- [x] Required sections and routes are documented.
- [x] All development phases are defined.
- [x] Client content requirements are defined.
- [x] Dummy content and confidentiality rules are documented.
- [x] Pending decisions are identified.
- [x] Phase 1 through Phase 9 were initially pending and remain explicitly sequenced.

### Completion Status

- Status: Completed
- Known issues: None established at Phase 0.
- Pending client decisions: See Client Content Brief.

## Phase 1 - React + Vite + Tailwind Setup and Design System

### Objectives

- [x] Initialize React with Vite.
- [x] Add Tailwind CSS v4.
- [x] Establish the design token and base application structure.

### Implementation Tasks

- [x] Initialize the approved package setup.
- [x] Configure Vite.
- [x] Create base HTML and React entry files.
- [x] Configure Tailwind CSS v4.
- [x] Add global typography and color tokens.
- [x] Create foundational reusable UI components.

### Testing Checklist

- [x] Run ESLint.
- [x] Run Vitest and React Testing Library.
- [x] Run production build.
- [x] Verify development and preview servers.
- [ ] Complete browser-automation viewport checks at all documented widths.

### Acceptance Criteria

- [x] Application runs locally.
- [x] Approved palette and typography are implemented.
- [x] Base architecture matches documentation.
- [x] React Router home, design-system, and 404 routing foundations are implemented.
- [x] Reusable UI components and centralized demo data are implemented.
- [x] Development-only route is absent from the production bundle.

### Completion Status

- Status: Completed
- Node.js: 24.18.0
- npm: 12.2.0
- React: 19.3.1
- React DOM: 19.3.1
- Vite: 6.4.6
- Tailwind CSS: 4.3.5
- React Router DOM: 7.18.7
- GSAP: 3.15.1
- Lucide React: 0.468.0
- Vitest: 2.1.9
- React Testing Library: 16.3.3
- ESLint: 9.39.5
- Test result: 15 of 15 tests passed.
- Lint result: Passed with no errors.
- Production build: Passed.
- Development server: Verified at `http://localhost:5173/`.
- Production preview: Verified at `http://localhost:4173/`.
- Dependency audit: Production dependencies report 0 vulnerabilities. Full audit reports 6 development-tool findings associated with the Vitest dependency chain; `npm audit fix --force` was not run because it would introduce a breaking Vitest upgrade.
- Known issues: Browser-automation viewport screenshots and Lighthouse checks remain for Phase 7.
- Pending client decisions: Client identity, approved content, profile imagery, resume, and domain information remain pending.

## Phase 2 - Navbar, Hero and About Me

### Objectives

- [x] Implement the global navigation and opening sections.

### Implementation Tasks

- [x] Build Navbar and mobile navigation.
- [x] Build Hero.
- [x] Build About Me.
- [x] Add active section indicators.
- [x] Add centralized profile and navigation content.

### Testing Checklist

- [x] Test desktop and mobile navigation.
- [x] Test keyboard menu behavior.
- [x] Test section anchors.
- [x] Verify missing resume handling.
- [x] Verify missing social-link handling.

### Acceptance Criteria

- [x] Navbar, hero, and about sections work responsively.
- [x] Navigation is keyboard and screen-reader accessible.
- [x] Demo content is clearly identified.
- [x] Unavailable future navigation and resume links are hidden.
- [x] Reduced-motion behavior is configured.

### Completion Status

- Status: Completed
- Lint result: Passed.
- Test result: 23 of 23 tests passed.
- Production build: Passed.
- Development server: Verified on fallback port `http://localhost:5174/` because port 5173 was occupied.
- Browser verification:
  - 375px: No horizontal overflow; mobile menu opens and closes with Escape.
  - 768px: No horizontal overflow; desktop navigation layout is active.
  - 1440px: No horizontal overflow; desktop two-column hero layout is active.
- Browser screenshot captures: 375px, 768px, and 1440px.
- Known issues:
  - The full 320px–1920px viewport sweep remains in Phase 7.
  - Lighthouse and formal WCAG audit remain in Phase 7.
- Dependency audit:
  - Production dependencies: 0 vulnerabilities.
  - Full audit still reports 6 development-tool findings in the Vitest dependency chain.

## Phase 3 - Expertise, Tools and Professional Experience

### Objectives

- [x] Implement skills, tools, and experience timeline.

### Implementation Tasks

- [x] Build Expertise.
- [x] Build Tools.
- [x] Build Experience.
- [x] Create centralized expertise, tool, and experience data.

### Testing Checklist

- [x] Verify responsive grids and timeline.
- [x] Verify only configured items render.
- [x] Test missing optional content behavior.
- [x] Test data uniqueness and empty-duration handling.
- [x] Verify direct hashes and mobile menu behavior.

### Acceptance Criteria

- [x] Skills, tools, and experience are separated from presentation.
- [x] Demo items are explicitly identified and not presented as verified real content.
- [x] Expertise, Tools, and Experience navigation links are available.
- [x] Tools remains grouped under Expertise in the active navigation state.
- [x] Existing Home and About functionality remains intact.

### Completion Status

- Status: Completed
- Lint result: Passed.
- Test result: 33 of 33 tests passed.
- Production build: Passed.
- Production dependency audit: 0 vulnerabilities.
- Full audit: 6 development-tool findings remain in the Vitest dependency chain.
- Development server: Verified at fallback port `http://localhost:5174/`.
- Browser verification:
  - 375px: No horizontal overflow and mobile navigation remained operable.
  - 768px: No horizontal overflow and tool grid rendered correctly.
  - 1440px: No horizontal overflow and timeline rendered correctly.
- Broken images: None detected.
- Demo content: Expertise, tools, and experience are clearly marked as demo.
- Known issues:
  - The full 320px–1920px viewport sweep remains in Phase 7.
  - Formal WCAG and Lighthouse audits remain in Phase 7.

## Phase 4 - Projects and Individual Case Studies

### Objectives

- [x] Implement project cards and case study routes.

### Implementation Tasks

- [x] Build Projects.
- [x] Add category filtering.
- [x] Build ProjectDetails.
- [x] Add project slug lookup.
- [x] Build invalid slug handling.
- [x] Configure React Router routes.
- [x] Add local project SVG thumbnails.
- [x] Add related projects and verified-metric handling.

### Testing Checklist

- [x] Test direct case study navigation.
- [x] Test unknown slugs.
- [x] Test project filtering and demo labels.
- [x] Test current-project exclusion in related projects.
- [x] Test one H1 and case-study route rendering.
- [ ] Browser back and forward behavior requires the final interactive browser pass.

### Acceptance Criteria

- [x] Project routes and not-found behavior work.
- [x] No fabricated project metrics are rendered.
- [x] Work navigation is enabled and Explore My Work navigates to Projects.
- [x] Back to Projects navigation is implemented.
- [x] Existing sections remain integrated.

### Completion Status

- Status: Completed
- Lint result: Passed.
- Test result: 42 of 42 tests passed.
- Production build: Passed.
- Production dependency audit: 0 vulnerabilities.
- Full audit: 6 development-tool findings remain in the Vitest dependency chain.
- Browser verification:
  - 375px: No horizontal overflow or broken images.
  - 768px: No horizontal overflow or broken images.
  - 1440px: No horizontal overflow or broken images.
- Direct case study: `/projects/ecommerce-campaign` verified.
- Invalid slug: Rendered through the existing NotFound experience in unit tests.
- Demo content: All four projects and all metrics remain clearly identified and unverified.

## Phase 5 - Certifications, Education, Contact and Footer

### Objectives

- [x] Complete all remaining portfolio sections.

### Implementation Tasks

- [x] Build Certifications.
- [x] Build Education.
- [x] Build Contact.
- [x] Build Footer.
- [x] Preserve the existing custom 404 page.

### Testing Checklist

- [x] Verify optional sections hide cleanly.
- [x] Verify social links and resume links.
- [x] Test keyboard navigation and footer behavior.
- [x] Test certificate modal open, close, and Escape behavior.
- [x] Verify shared footer on the homepage and case-study page.

### Acceptance Criteria

- [x] All planned sections render or hide gracefully.
- [x] No prohibited contact or sales functionality exists.
- [x] Demo certifications and education are clearly labeled.
- [x] Contact and resume information remain unavailable until approved.
- [x] Footer navigation and back-to-top behavior are implemented.

### Completion Status

- Status: Completed
- Lint result: Passed.
- Test result: 52 of 52 tests passed.
- Production build: Passed.
- Production dependency audit: 0 vulnerabilities.
- Full audit: 6 development-tool findings remain in the Vitest dependency chain.
- Browser verification:
  - 375px: No horizontal overflow or broken images; certificate modal opens and closes.
  - 768px: Education and contact layouts verified.
  - 1440px: Contact and shared footer verified.
- Known issues:
  - Formal WCAG auditing remains in Phase 7.
  - The full 320px–1920px viewport sweep remains in Phase 7.
  - Browser back/forward automation remains pending.

## Phase 6 - GSAP Animations and Premium UI Polish

### Objectives

- [x] Add restrained GSAP motion and final UI polish.

### Implementation Tasks

- [x] Add page entrance and hero reveals.
- [x] Add section ScrollTrigger reveals.
- [x] Add subtle hover motion.
- [x] Add reduced-motion handling.
- [x] Audit animation cleanup.

### Testing Checklist

- [x] Verify reduced-motion behavior.
- [x] Verify cleanup on route changes.
- [x] Verify mobile animation behavior.
- [x] Test project filtering and back-to-top behavior.
- [x] Test mobile menu behavior.

### Acceptance Criteria

- [x] Motion remains subtle and accessible.
- [x] Important content remains immediately available.
- [x] GSAP context cleanup is implemented through scoped components.
- [x] ScrollTrigger registration is centralized.
- [x] Hero, cards, filters, menu, and routes preserve existing functionality.

### Completion Status

- Status: Completed
- Lint result: Passed.
- Test result: 59 of 59 tests passed.
- Production build: Passed.
- Production dependency audit: 0 vulnerabilities.
- Full audit: 6 development-tool findings remain in the Vitest dependency chain.
- Baseline bundle size: 1,356,854 bytes.
- Phase 6 bundle size: 1,358,965 bytes.
- Bundle change: +2,111 bytes.
- Browser verification:
  - 375px: No horizontal overflow or broken images.
  - 768px: No horizontal overflow or broken images.
  - 1440px: No horizontal overflow or broken images.
  - Reduced-motion mode: Verified.
  - Normal-motion mode: Verified.
  - Mobile menu: Open, close, and Escape behavior verified.
  - Project filters: Rapid category switching verified.
  - Direct case study route: Verified with one H1.
- Known issues:
  - Formal accessibility auditing remains in Phase 7.
  - Lighthouse remains in Phase 7.
  - Full 320px–1920px viewport sweep remains in Phase 7.

## Phase 7 - Responsive, Accessibility, Performance and SEO

### Objectives

- [x] Complete quality and launch-readiness testing.

### Implementation Tasks

- [x] Test all documented breakpoints.
- [x] Run accessibility audits.
- [x] Optimize images and fonts.
- [x] Configure SEO metadata and social previews.
- [x] Prepare robots and sitemap procedure.
- [x] Evaluate prerendering for case study metadata.
- [x] Configure Vercel SPA routing.

### Testing Checklist

- [x] 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, 1920px.
- [x] No horizontal overflow.
- [x] Keyboard checks and automated accessibility scans.
- [ ] Screen-reader testing not performed.
- [x] Lighthouse checks.
- [x] Direct route checks.

### Acceptance Criteria

- [x] Responsive and automated accessibility requirements are met.
- [x] Performance and SEO targets are measured honestly.
- [x] Known limitations are documented.

### Completion Status

- Status: Completed with documented limitations
- Unit tests: 62 of 62 passed under Vitest 4.1.12.
- Playwright: 22 passed, 2 Chromium-only screenshot skips, across Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2.
- Automated axe: Homepage passed in all three engines under reduced-motion mode.
- Responsive matrix: 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, 1920px; no document overflow.
- Lighthouse final mobile homepage: Performance 80, Accessibility 100, Best Practices 100, SEO 66.
- Lighthouse mobile case study: Performance 97, Accessibility 100, Best Practices 100, SEO 66.
- Lighthouse desktop homepage: Performance 98, Accessibility 100, Best Practices 100, SEO 66.
- Production output: 719304 bytes.
- ProjectDetails JavaScript chunk: 6968 bytes raw / 2498 bytes gzip.
- Main JavaScript chunk: 443.67 KB raw / 146.42 KB gzip.
- Main CSS chunk: 30.46 KB raw / 6.63 KB gzip.
- Dependency audit: 0 vulnerabilities in production and full audit.
- Known issue: Mobile homepage performance remains below the 90 target; profile preload improved LCP from 2.6s to 2.2s but TBT remained around 790ms.
- Known issue: Demo noindex directives intentionally reduce Lighthouse SEO; real indexing awaits Phase 8/9 approval.

### Phase 7 Regression Note

Phase 7 remains completed as originally recorded. Changes to the shared navigation, UI components, and design tokens in Phase 6B.1 require regression checks for all responsive breakpoints, keyboard/axe behavior, production route handling, and bundle output. New Phase 6B.1 results are recorded below rather than rewriting the original Phase 7 evidence.

## Phase 7R - Final Regression and Responsive Quality Pass

### Objectives

- [x] Regress responsive layouts, navigation, routes, metadata, interactions, and accessibility after Phase 6B.
- [x] Measure final production output and repeat Lighthouse checks after the critical-font preload changes.
- [x] Resolve verified responsive, loading, and test stability issues without changing approved scope.
- [x] Preserve demo content and noindex safeguards; leave Phase 8 and Phase 9 on hold.

### Testing Checklist

- [x] Run ESLint, all Vitest tests, production build, and full/production-only npm audits.
- [x] Run Playwright in Chromium, Firefox, and WebKit across the documented responsive matrix.
- [x] Audit home, case-study, dialog, menu, filter, and NotFound states with axe and keyboard assertions.
- [x] Check direct hash offsets, images, local font preloads, browser console, case-study metadata, and dialog bounds.
- [x] Review production security-sensitive rendering patterns, external-link protections, local SVGs, and dependency audit results.
- [ ] Manual screen-reader testing and physical iOS Safari testing remain unavailable.

### Completion Status

- Status: Completed with documented limitations.
- ESLint passed; Vitest passed 106/106; production build passed at 801,742 bytes.
- Full and production-only `npm audit` each reported zero vulnerabilities.
- Playwright passed 79 tests with two intentional screenshot-only skips across Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2.
- All eight documented widths, both short-landscape sizes, case-study routes, mobile menu, filters, certificate dialog, NotFound, direct hashes, and demo noindex safeguards passed.
- Lighthouse scores and security review findings are recorded in [the Phase 7R report](phase-7r-report.md).
- Known limitations: The app is a client-rendered SPA; demo routes remain noindex; screen-reader testing and physical iOS Safari verification remain open.

## Phase 6B.1 - Premium Design System, Typography, UI Components, Icon System, and Navigation

### Objectives

- [x] Audit the existing desktop, tablet, mobile, mobile-menu, design-system, and case-study presentation.
- [x] Establish a documented creative direction and reusable visual tokens.
- [x] Improve typography, shared UI primitives, monogram, icons, and navigation.
- [x] Preserve sections, centralized demo content, and route architecture.

### Implementation Tasks

- [x] Extend Tailwind CSS v4 theme and semantic CSS tokens.
- [x] Implement responsive editorial typography and flexible section headings.
- [x] Upgrade buttons, badges, cards, and decorative/meaningful icon handling.
- [x] Add profile-data-driven monogram and floating navbar.
- [x] Redesign the mobile menu with focus, scroll-lock, and reduced-motion behavior.
- [x] Upgrade the development-only design-system preview.
- [x] Document the visual audit, design direction, and 6B.2–6B.6 roadmap.

### Baseline Checks

- ESLint: Passed.
- Unit tests: 62 passed.
- Production build: Passed.
- Production dependency audit: 0 vulnerabilities.
- Full dependency audit: 0 vulnerabilities.
- Baseline screenshots: `docs/phase-6b-reports/before/`.

### Final Regression and Acceptance Checks

- [x] Responsive matrix and visual review.
- [x] Keyboard behavior and automated accessibility scan.
- [x] Homepage, case-study, 404, and development-only routes.
- [x] Unit tests, lint, production build, and dependency audit.
- [x] Before/after screenshots and output-size comparison.

### Completion Status

- Status: Completed.
- Unit tests: 68 of 68 passed; ESLint passed.
- Production build: Passed; production and full dependency audits reported 0 vulnerabilities.
- Playwright: 8 of 8 Chromium tests passed, including homepage, case-study, 404, development-only route, mobile menu, project filters, certificate dialog, and screenshots.
- Accessibility: Homepage passed the automated WCAG 2.2 AA axe scan; mobile-menu Escape/focus restoration passed.
- Responsive matrix: 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px; no horizontal overflow.
- Production output: 744,248 bytes, up 24,944 bytes (3.5%) from the Phase 7 baseline of 719,304 bytes. Main JS: 446.73 KB raw / 147.40 KB gzip; CSS: 52.33 KB raw / 10.62 KB gzip; ProjectDetails: 6.97 KB raw / 2.50 KB gzip.
- Production bundle contains no development design-system route strings; `/dev/design-system` falls through to NotFound.
- Before/after visual evidence: `docs/phase-6b-reports/before/` and `docs/phase-6b-reports/after/`.
- Firefox and WebKit were not rerun for this phase; Chromium was the available browser engine.
- Phase 7 records are preserved; later Phase 6B stages are not started.

## Phase 8 - Real Client Content Integration (partial)

Owner-requested navigation and Hero follow-up: the header scrolls with the document on home and case-study pages. Removed the sticky-header anchor offset and moved case reading progress to the top edge. The Hero no longer has a manual pause/play control. Reduced motion and automatic offscreen and hidden-tab suspension remain. Lint, production build and 16 targeted unit tests passed. Six Chromium checks passed initially and the seventh passed after fixing a test selector for the router-generated hash URL.

Local checks passed for ESLint, production build and 103 unit tests. Chromium passed 27 tests with two certificate-only checks skipped because no credentials were supplied. Responsive checks covered 320–1920 px and short landscape. The homepage and both webinar pages had zero violations in the sampled mobile axe scans. Screenshots are in ignored `reports/content/`. Firefox, WebKit, live deployment and the external portfolio destination were not verified for this update.

The owner requested integration of Kartik_Malusare_Portfolio_Content.pdf. This supersedes the earlier Phase 8 hold for that material only. No deployment or indexing was requested.

### Objectives

- [ ] Replace dummy content with approved client content.

### Implementation Tasks

- [x] Update profile data.
- [x] Update expertise and tools. Suggested tools are marked for exploration.
- [x] Replace fictitious employers with college sponsorship experience and ongoing learning.
- [ ] Add approved projects and screenshots.
- [ ] Add verified metrics.
- [x] Update three education entries and hide the empty certificate gallery.
- [ ] Obtain completed credential details and approved previews.
- [ ] Add final social links and resume.
- [x] Remove demo records and labels from the rendered portfolio.

Both webinar case studies use existing illustrations. The supplied figures are explicitly unverified and remain outside the public site. Evidence and spend disclosure approval, a portrait, professional social links, tool proficiency details, a resume and completed credentials remain pending. The missing certificate gallery is covered with test-only fixtures. See [content review](client-content.md).

### Testing Checklist

- [ ] Complete content approval checklist.
- [ ] Verify all confidential data removal.
- [ ] Verify every external URL and asset.

### Acceptance Criteria

- [ ] Published content is approved.
- [ ] No placeholder or fake result remains.

## Phase 9 - Final Review, Deployment and Handover (ON HOLD)

### Objectives

- [ ] Complete final review and deploy to Vercel.

### Implementation Tasks

- [ ] Run final production build.
- [ ] Review deployment and redirects.
- [ ] Test production routes.
- [ ] Prepare handover documentation.

### Testing Checklist

- [ ] Production build succeeds.
- [ ] Direct routes and 404 work in deployment.
- [ ] Accessibility and performance checks are repeated.

### Acceptance Criteria

- [ ] Deployment is complete or a blocker is documented.
- [ ] Handover items are known and supplied.

## Pending Decisions

- [ ] Confirm client name and professional designation.
- [ ] Confirm approved profile photograph.
- [ ] Confirm professional biography.
- [ ] Confirm skills and tools.
- [ ] Confirm employment history.
- [ ] Confirm projects and case studies.
- [ ] Confirm available verified metrics.
- [ ] Confirm certifications and credential links.
- [ ] Confirm education.
- [ ] Confirm professional email and social profiles.
- [ ] Confirm resume PDF.
- [ ] Confirm final domain preference.


## Phase 6B.2 - Cinematic Hero

- [x] Record the Phase 6B.1 hero before changes and preserve the original Phase 7 evidence.
- [x] Implement the editorial headline, interactive background, portrait, orbital SVGs, specialization strip, and hero navigation.
- [x] Verify the local placeholder and optional CV behavior, reduced motion, and StrictMode cleanup.
- [x] Capture and review the settled hero and spotlight state.
- [x] Re-run the affected Phase 7 checks for responsive layout, motion preferences, keyboard controls, automated accessibility, production routes and demo indexing, and bundle size.
- [ ] Screen-reader verification remains open from Phase 7.
- [ ] Phase 8 portrait integration and photography-specific crop review remain pending.

See the [Phase 6B.2 verification evidence](phase-6b-redesign.md#phase-6b2-verification) for the current results. Phase 6B.3 requires approval.


## Phase 6B.3 - Editorial About, Expertise and Tools

- [x] Confirm and preserve the Phase 6B.2 hero implementation and prior verification record.
- [x] Capture the Phase 6B.2 About, Expertise and Tools baselines at 375, 768 and 1440px.
- [x] Implement the editorial portrait and focus list, eight illustrated expertise tiles, and eight-tool ecosystem.
- [x] Verify responsive bounds, content fallback, reduced motion, pointer behavior, navigation, and the redesigned section accessibility scans.
- [x] Capture and review the redesigned sections, desktop spotlight, and full homepage.
- [x] Regress affected Phase 7 responsive, accessibility, preview, route, indexing and bundle checks.
- [ ] Screen-reader testing remains open from Phase 7.
- [ ] Phase 8 approved portrait and platform logos remain pending.

See the [Phase 6B.3 verification report](phase-6b-redesign.md#phase-6b3-verification). Phase 6B.4 requires approval.


## Phase 6B.4 - Professional Journey, Selected Work and Case Studies

- [x] Rebuild and verify the Phase 6B.3 baseline and capture current layouts.
- [x] Redesign the ordered career trail, selected work gallery and case-study route.
- [x] Replace generic project thumbnails with original local illustrations.
- [x] Verify filter, spotlight, scroll progress, history, metric approval, image fallback and related navigation behavior.
- [x] Capture and review the three widths, filter and hover states, related navigation and full homepage.
- [x] Regress Phase 7 layout, accessibility, routing, demo indexing and bundle checks.
- [ ] Manual screen-reader verification remains open.
- [ ] Approved client project assets, employment history and verified campaign data remain pending.

See the [Phase 6B.4 verification report](phase-6b-redesign.md#phase-6b4-verification). Phase 6B.5 requires approval.


## Phase 6B.5 - Credentials, Education, Contact and Footer

- [x] Rebuild and test the Phase 6B.4 baseline and preserve its evidence.
- [x] Capture the baseline closing sections and dialog on phones, tablets and desktop.
- [x] Implement the credential gallery, native preview, numbered academic rows, cinematic contact, and shared signature footer.
- [x] Regress certificate focus and scroll locking, navigation, optional links and resume, reduced motion, and back-to-top.
- [x] Review final screenshots, responsive reflow, accessibility and performance.
- [ ] Manual screen-reader testing remains open.
- [ ] Approved client contact details, credentials, education and resume pending Phase 8.

See the [Phase 6B.5 verification report](phase-6b-redesign.md#phase-6b5-verification).

## Phase 6B.6 - Advanced Motion, Transitions and Final Creative Polish

- [x] Capture verified before/after homepage and case-study screenshots at 375px, 768px and 1440px.
- [x] Add a brief pathname-only route entrance with first-render, hash-navigation, reduced-motion and interruption safeguards.
- [x] Apply magnetic movement to project-card arrows without moving their link hitboxes; verify listener cleanup.
- [x] Reflow Expertise into two readable columns from 375px while retaining one column at 320px.
- [x] Run lint, unit tests, production build, dependency audits, responsive checks and the Chromium/Firefox/WebKit suite.
- [ ] Manual screen-reader verification remains open.
- Phase 7R was intentionally outside Phase 6B.6 and was executed separately afterward; see the [Phase 7R report](phase-7r-report.md).

Verification: ESLint passed; Vitest passed 106/106; the production build passed at 801,181 bytes; both dependency audits reported zero vulnerabilities; Playwright passed 70 checks with two intentional screenshot-only skips across the three configured browsers. No Lighthouse run was repeated. See the [Phase 6B.6 report and visual evidence](phase-6b-redesign.md#phase-6b6-final-motion-and-creative-polish).

## Hero redesign

- [x] Replace the portrait, orbit, and two-column layout with a full-width Canvas 2D data wave background and coordinated GSAP text entrances.
- [x] Verify keyboard pause/play and responsive layout from 320px to 1920px, including touch behavior, reduced motion, and the no-canvas fallback.
- [x] Confirm the wave loop stops offscreen and on a simulated tab visibility change. Verify frame cancellation and observer cleanup under React Strict Mode.
- [x] Pass lint, all 105 unit tests, the production build, and the GitHub Pages build and preview.
- [x] Pass all 15 Hero Playwright checks across Chromium, Firefox, and WebKit.
- [x] Verify all four direct case-study routes, both critical font preloads, demo noindex metadata, and the existing About portrait in the Pages preview.
- [x] Capture the 375px, 768px, and 1440px Hero screenshots under `reports/hero-wave/` and pass the Hero axe accessibility scan.

Phase 8 and Phase 9 remain on hold.


## Phase 7T - Client-approved Luxury Theme Migration

### Follow-up on 13 December 2026

- [x] Verify prior theme and full-width Hero, restore borders, refine lighting, contrast and selected states, and check SVGs and animation cleanup.
- [x] Check all eight widths and short landscape. Capture comparisons in `reports/phase-7t/`.
- [x] Pass lint, 105 unit tests, root and Pages builds and both audits (zero vulnerabilities). Playwright initially passed 62 with 23 failures and two skips. All 23 passed on serial rerun. The earlier WebKit warning did not recur in the successful case loop.
- [x] Record Lighthouse and bundle deltas in [performance](performance.md). Mobile home performance is below target at 82.5. Manual screen-reader and physical iOS checks remain open.
- Owner approval for real content and deployment remains pending. See the [follow-up report](phase-7t-report.md). The original migration record follows.

### Completed work

- [x] Replace the active Navy/Teal theme with the approved Wine Red `#722F37`, Ivory `#F5F0E6`, and Black `#191716` palette and its supporting colors.
- [x] Centralize Tailwind v4 and CSS semantic tokens, surfaces, typography colors, borders, focus, gradients, selection, spotlight/glow, and shadow values.
- [x] Recolor the full-width Canvas Hero, navbar, all editorial and cinematic sections, case studies, shared controls, local SVG artwork, placeholders, and favicon.
- [x] Keep the eight skills, original illustrations, profile image, demo data, routes, metrics safeguards, fonts, animation lifecycle, and reduced-motion behavior.
- [x] Make Vite base path and router basename agree: `/` for standard builds, repository subpath for Pages builds.
- [x] Update theme documentation and capture before/after visual evidence.

### Verification

- ESLint passed. Vitest passed 105/105 tests. Standard production build and Pages build passed.
- Root-based Playwright run: 67 passed, 3 failed, 2 screenshot-only skips. Two Firefox timeout failures passed when rerun individually; one WebKit case-study check reproducibly reports preloaded-font console warnings.
- Hero Playwright suite: 15/15 passed across Chromium, Firefox, and WebKit on the Pages preview. Root-based responsive, route, axe, keyboard, and reduced-motion checks passed in all browsers except the recorded Firefox contention timeouts, which passed in isolation.
- Full homepage and representative case-study screenshots are stored in `reports/theme-migration/after/` at 375px, 768px, and 1440px. Existing old-palette baselines are in `docs/phase-6b-reports/final-polish/after/`. These report directories are locally ignored artifacts.
- Manual screen-reader review, Lighthouse reruns, and physical iOS Safari review were not part of this theme phase.

### Known issues and pending decisions

- WebKit emits delayed warnings that the critical Manrope 700 and Inter 400 preloads were unused during the case-study loop; the check remains documented and visible.
- Existing Phase 7R screen-reader and physical iOS Safari limitations remain.
- Phase 8 real client content and Phase 9 deployment remain ON HOLD; no real client content was integrated.

See [the theme migration report](theme-migration-report.md) for palette/contrast notes and full browser evidence.
