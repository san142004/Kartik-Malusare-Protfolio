# Phase 6B — Premium Creative Redesign

## Status and Scope

Phase 6B is an additive redesign track after the existing Phase 7 quality and launch-readiness work. This implementation is limited to **Phase 6B.1: Premium Design System, Typography, UI Components, Icon System, and Navigation Redesign**. Homepage content, centralized demo data, project architecture, and client-content approval rules remain unchanged.

Phase 7 remains completed with its documented limitations. The shared UI and navigation changes in this phase require regression testing of the affected Phase 7 responsive, accessibility, and performance checks.

## Existing Visual Audit

The original homepage, mobile menu, design-system preview, and an existing case study were opened in the development server and reviewed at desktop, tablet, and mobile widths. Baseline screenshots are stored outside publicly served assets:

- [Homepage — 375px](./phase-6b-reports/before/homepage-375.png)
- [Homepage — 768px](./phase-6b-reports/before/homepage-768.png)
- [Homepage — 1440px](./phase-6b-reports/before/homepage-1440.png)
- [Mobile menu — 375px](./phase-6b-reports/before/mobile-menu-375.png)
- [Case study — 1440px](./phase-6b-reports/before/case-study-1440.png)

The baseline looked generic for several concrete reasons:

- The navigation was a full-width rectangular header with initials as plain text and no distinct container or active marker beyond a simple underline.
- Reusable buttons were mostly solid or outlined rectangular controls with color-only hover changes.
- Expertise icons were unframed Lucide glyphs; cards shared the same border, radius, and surface treatment.
- Repeated equal-size grids and similar border treatments made separate sections feel assembled from one template.
- Section headings shared one relatively narrow size range and had no reusable number, hairline, split layout, or display scale.
- The mobile menu was a short dark panel below the header rather than a full-height editorial navigation surface.
- The existing palette and local Manrope/Inter fonts were sound, but there were no semantic tokens for glass, deep backgrounds, display type, motion categories, or elevation.

The case-study content, project filters, profile placeholders, and demo labels were present and functioning; the redesign therefore focuses on shared materials and navigation rather than new section compositions.

## Creative Direction and Principles

**Cinematic luxury × digital intelligence** uses the approved Midnight Navy (`#101C2C`), Signature Teal (`#16B8A6`), and Warm Ivory (`#F3EBDD`) as its anchors. Deep Navy and restrained teal lighting add depth; Soft Ivory and fine borders preserve editorial warmth.

- Use typography and spacing for hierarchy before adding decoration.
- Reserve luminous teal for selected emphasis, active navigation, and meaningful interaction.
- Apply glass only to navigation and focused overlays, with opaque fallbacks.
- Keep icons, cards, and buttons useful without hover or motion.
- Maintain a personal-portfolio identity; do not introduce service sales, lead generation, or fabricated client material.

## Design Tokens and Materials

`src/index.css` now extends the Tailwind CSS v4 theme with Deep Navy, Luminous Teal, Deep Teal, semantic foreground/background colors, mono typography, and responsive display/heading/body sizes. Root custom properties cover semantic surfaces, text, borders, focus, glow, gradients, shadow, spacing, motion durations, and easing.

Reusable visual classes provide:

- Cinematic layered dark surfaces.
- Editorial light surfaces.
- Selective translucent glass with an opaque fallback.
- A subtle dotted/gradient texture and fine decorative rules.
- Responsive editorial typography and section-heading layout.

The approved Phase 7 accessible accent `#05665F` remains the text accent on light surfaces; `#087F73` is retained as a supporting Deep Teal token rather than replacing that contrast-adjusted value.

## Typography and Section Headings

Manrope and Inter remain locally bundled; no font dependency or external font request was added. Responsive typography uses `clamp()`-based display, H1–H4, body, and mono-label tokens, with controlled negative tracking and readable line heights. A system monospace stack is used for section numbers and technical labels.

`SectionHeading` keeps its existing API and adds optional section numbers, accent words, and a split editorial layout. It retains semantic heading levels, existing eyebrow/highlight props, and responsive left/center alignment.

## Shared UI Systems

- **Buttons:** Existing primary, secondary, outline, ghost, and text variants remain. The primary action uses a teal gradient, restrained shine, small lift/press feedback, and accessible disabled/loading states. Dark-context styles are opt-in.
- **Icons:** `PremiumIcon` wraps Lucide glyphs with consistent stroke, a quiet geometric detail, and decorative-by-default accessibility. A provided label exposes it as a named image.
- **Cards:** Existing `dark`, `light`, and `outline` variants remain; `cinematic`, `editorial`, `glass`, and `spotlight` are available. Spotlight coordinates are written to local CSS variables from a scoped pointer listener; touch and reduced-motion modes remain static, and listeners are removed on unmount.
- **Badges:** Existing `neutral`, `teal`, and `outline` variants remain; `accent`, `technical`, and `category` treatments are added without changing badge content.
- **Monogram:** `Monogram` uses supplied profile initials and derives up to two initials from the profile name only when none are supplied. It is decorative by default; the navbar includes it in the brand link's accessible name. It does not invent a permanent client logo.

## Navigation and Motion

The sticky header now contains a floating translucent navigation capsule, data-driven profile monogram, centered section links, active underline/glow, and a resume link only when a local resume path exists. Scroll-state styling changes paint only, not dimensions. Scroll state updates only when crossing its threshold.

The mobile menu uses a full-height dark editorial overlay with numbered links, visible close control, safe-area padding, internal scrolling, Escape handling, focus trapping/restoration, scroll locking, desktop-breakpoint dismissal, and a short exit state that becomes inert immediately. Reduced motion avoids the entrance animation. `useActiveSection` continues using IntersectionObserver and now also handles browser history navigation.

Motion categories and timings are centralized in `src/utils/animationConfig.js`; existing GSAP usage and cleanup conventions are preserved. No new animation dependency was added.

## Development Preview

`/dev/design-system` remains guarded by `import.meta.env.DEV` in `src/App.jsx` and is not included in production routing. The upgraded preview demonstrates the palette, surfaces, responsive type, headings, buttons and states, icon variants, cards including spotlight, badges, monograms, focus, and reduced-motion behavior.

## Accessibility and Performance Decisions

- Focus indicators and existing keyboard semantics remain; active anchors use `aria-current="location"` and the active case-study work route uses `aria-current="page"`.
- Icons are hidden from assistive technology unless given a meaningful label.
- Informational card markup remains non-interactive.
- Mobile navigation becomes inert and releases scroll lock immediately on close; focus returns to its trigger.
- Reduced-motion styles disable the decorative background and transitions; touch-only cards do not attach spotlight listeners.
- The implementation uses CSS, existing Lucide SVGs, and existing GSAP only. No random external assets, generated client imagery, fake certificates, or added dependencies were used.

## Visual Asset Strategy

Phase 6B.1 adds no third-party assets. Decorative details are CSS geometry and Lucide glyphs; local fonts and demo illustrations remain unchanged. Future custom artwork should be original, stored under organized local asset folders, and reviewed for client approval and source/usage rights before use.

## Verification Record

Baseline checks before implementation: ESLint passed, 62 unit tests passed, production build passed, and both production-only and full `npm audit` reported zero vulnerabilities.

Final checks: ESLint passed; 68 of 68 unit tests passed; the production build passed; and both production-only and full `npm audit` reported zero vulnerabilities. The Chromium Playwright suite passed 8 of 8 tests, including homepage and case-study routes, 404 and development-only routes, the responsive matrix, mobile navigation, the certificate dialog, and screenshots. The homepage passed the automated WCAG 2.2 AA axe scan; mobile-menu Escape and focus restoration also passed.

The responsive matrix covered 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px with no horizontal overflow. Firefox and WebKit were not rerun for this phase; Chromium was the available browser engine.

The production output is 744,248 bytes, up 24,944 bytes (3.5%) from the recorded Phase 7 baseline of 719,304 bytes. The main JavaScript chunk is 446.73 KB raw / 147.40 KB gzip, the CSS chunk is 52.33 KB raw / 10.62 KB gzip, and the ProjectDetails chunk is 6.97 KB raw / 2.50 KB gzip. The production bundle contains no development design-system route strings, and `/dev/design-system` resolves to the custom NotFound page.

Before/after screenshots are stored in `docs/phase-6b-reports/before/` and `docs/phase-6b-reports/after/`. Phase 6B.1 is complete; later Phase 6B stages remain unstarted pending separate approval.

## Redesign Roadmap

1. **6B.1 — Premium Design System, Typography, UI Components, Icon System, and Navbar** (this phase).
2. **6B.2 — Cinematic Hero, Interactive Background, Profile Composition, and Digital Graphics.**
3. **6B.3 — Editorial About, Interactive Bento Grid, and Animated Tools Ecosystem.**
4. **6B.4 — Scroll-driven Experience Timeline, Cinematic Projects, and Case Study Redesign.**
5. **6B.5 — Certifications, Education, Contact, and Premium Footer Redesign.**
6. **6B.6 — Advanced Motion, Transitions, Cross-section Visual Consistency, and Final Creative Polish.**

Each subsequent redesign stage requires separate approval.


## Phase 6B.2 Cinematic Hero

The homepage uses a full-bleed Deep Navy stage, oversized Manrope typography, and a double-edged portrait arch. A fine grid and original orbital linework carry the digital theme. The targeting tile and unscaled SVG signal reference campaign work. The existing demo profile image sits within the arch and stays clearly identified. The two primary tasks are available as section links, with a dedicated scroll control and a quiet specialization strip along the lower rule.

The scoped GSAP sequence overlaps lighting, eyebrow and identity, headline, description, portrait mask, orbital details, and the scroll arrow. Its last detail settles in under one second. The spotlight translates a radial gradient using hero-local pointer coordinates and animates the portrait up to 8px per axis. It resets on exit, pointer cancellation, or window blur. On touch and reduced-motion devices the underlying composition stays in place. Tablet condenses the stage and reduces decorative density. Mobile stacks the portrait below the actions.

### Phase 6B.2 verification

| Width | Phase 6B.1 baseline | Phase 6B.2 settled |
| --- | --- | --- |
| 375px | [Before](phase-6b-reports/hero/before/hero-375.png) | [After](phase-6b-reports/hero/after/hero-375.png) |
| 768px | [Before](phase-6b-reports/hero/before/hero-768.png) | [After](phase-6b-reports/hero/after/hero-768.png) |
| 1440px | [Before](phase-6b-reports/hero/before/hero-1440.png) | [After](phase-6b-reports/hero/after/hero-1440.png) |

[Full mobile hero](phase-6b-reports/hero/after/hero-375-full.png) · [Desktop spotlight](phase-6b-reports/hero/after/hero-1440-spotlight.png)

Visual review replaced the square-on-square framing with an offset arch, adjusted headline spacing, and shortened the tablet stage. At phone heights the portrait continues below the first viewport so the name, designation, and actions stay ahead of it. The reference silhouette remains deliberately simple and flat. An approved portrait should be reviewed in the arch during Phase 8.

| Bundle | Baseline | Phase 6B.2 |
| --- | ---: | ---: |
| Total production output | 744,248 bytes | 756,508 bytes |
| Initial JS raw / gzip | 446.73 / 147.40 kB | 455.21 / 150.14 kB |
| CSS raw / gzip | 52.33 / 10.62 kB | 56.12 / 11.55 kB |
| Lazy case-study JS raw / gzip | 6.97 / 2.50 kB | 6.97 / 2.50 kB |

The build adds 12,260 bytes total (1.65%). The initial JS gzip increase is 2.74 kB. Inline artwork adds no image request, and the local portrait retains its existing high-priority load. No dependencies were added. Full and production-only npm audits each reported zero vulnerabilities.

The original Phase 7 record remains intact, including its mobile Lighthouse target miss and screen-reader testing gap. Phase 6B.2 exercises the affected layout, accessibility, performance, routing, and demo-indexing checks.


ESLint and the production build passed. Vitest passed all 76 tests, comprising the 68 existing tests and 8 hero tests. Playwright totals across the successful browser runs were 31 passed and 2 intentional screenshot skips.

| Browser | Passed | Skipped |
| --- | ---: | ---: |
| Chromium 159 | 11 | 0 |
| Firefox 159 | 10 | 1 |
| WebKit 27.2 | 10 | 1 |

The automated homepage axe scan reported zero tagged WCAG A/AA violations in all three engines. A separate 375px Chromium scan also reported zero violations. The eight-width checks covered 320, 375, 425, 768, 1024, 1280, 1440 and 1920px. Chromium additionally confirmed headline bounds, 44px hero actions, skip-link access, keyboard focus, and keyboard activation. Playwright covered 844 × 390 landscape, touch input, normal and reduced motion, spotlight reset, hero links, case-study navigation, mobile menu, certificate dialog, demo noindex, and production 404 routing. Development and production preview both served the homepage.

A mobile Lighthouse 13.7 lab run per production build measured a performance score of 81 before and 87 after. LCP was 2.54s before and 1.76s after. Total Blocking Time was 605ms before and 481ms after. CLS was 0 before and 0.0006 after. The score remains below the project target of 90. These are local lab measurements. Browser setup timeouts inside the initial sandbox were resolved for the cross-browser checks by running Firefox and WebKit in separate unsandboxed Playwright runs against localhost.

Phase 6B.2 is complete. Phase 6B.3 is the next redesign stage and requires approval.


## Phase 6B.3 Editorial About, Expertise and Tools

About opens with oversized Manrope on Warm Ivory, then moves through a captioned portrait, a two-paragraph biography and numbered focus rows. The portrait uses an offset rule, a tinted backing plane and a shallow entry mask. Its existing local illustration and dimensions are reserved. Expertise uses an ordered four-column desktop bento with wider tiles for the feature and selected supporting skills. Cards include distinct inline SVGs and restrained pointer-local lighting. Tablet uses two columns and mobile stacks the tiles, with compact illustrations alongside supporting copy.

Tools groups the eight existing records into five category stations. On desktop the stations flow down two rails linked to a central Digital Marketing orbit. The mobile layout starts with the hub and continues down a connected category list, using two columns for tool nodes when space permits. Labels are always present, and the illustrations convey no tool proficiency or campaign figures.

The original hero remains part of the page. Each redesigned section starts a finite GSAP sequence on viewport entry. About reveals heading, mask, rule and copy. Expertise staggers the tiles and draws the SVG strokes. Tools reveals the core, orbit, branches and nodes. The motion preference disables these reveals and the card spotlight. Informational cards and tool nodes preserve their reading order and stay out of the tab order.

### Phase 6B.3 verification

| Section | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| About | [Before](phase-6b-reports/editorial/before/about-375.png) · [After](phase-6b-reports/editorial/after/about-375.png) | [Before](phase-6b-reports/editorial/before/about-768.png) · [After](phase-6b-reports/editorial/after/about-768.png) | [Before](phase-6b-reports/editorial/before/about-1440.png) · [After](phase-6b-reports/editorial/after/about-1440.png) |
| Expertise | [Before](phase-6b-reports/editorial/before/expertise-375.png) · [After](phase-6b-reports/editorial/after/expertise-375.png) | [Before](phase-6b-reports/editorial/before/expertise-768.png) · [After](phase-6b-reports/editorial/after/expertise-768.png) | [Before](phase-6b-reports/editorial/before/expertise-1440.png) · [After](phase-6b-reports/editorial/after/expertise-1440.png) |
| Tools | [Before](phase-6b-reports/editorial/before/tools-375.png) · [After](phase-6b-reports/editorial/after/tools-375.png) | [Before](phase-6b-reports/editorial/before/tools-768.png) · [After](phase-6b-reports/editorial/after/tools-768.png) | [Before](phase-6b-reports/editorial/before/tools-1440.png) · [After](phase-6b-reports/editorial/after/tools-1440.png) |

[Full homepage before](phase-6b-reports/editorial/before/homepage-1440.png) · [Full homepage after](phase-6b-reports/editorial/after/homepage-1440.png) · [Desktop bento spotlight](phase-6b-reports/editorial/after/expertise-spotlight.png)

Visual review led to tighter supporting cards on phones and a clearer split between section headlines and descriptions on desktop. At 320px the shared section heading now allows emergency wrapping for long words. The decorative focus numerals use the existing contrast-adjusted accent. On phones, eight expertise tiles still make a long scroll. The portrait remains an illustration and the neutral tool logos deliberately repeat. Crop and logo treatments should be reviewed with approved Phase 8 assets.

The refreshed baseline passed lint, production build, and all 76 unit tests. The existing Phase 6B.2 record confirms the hero rollout and cross-browser verification. Phase 7's screen-reader testing gap and mobile Lighthouse target remain recorded.


| Bundle | Rebuilt Phase 6B.2 baseline | Phase 6B.3 |
| --- | ---: | ---: |
| Total production files | 756,549 bytes | 775,724 bytes |
| Initial JavaScript raw / gzip | 455.21 / 150.14 kB | 465.80 / 153.31 kB |
| CSS raw / gzip | 56.16 / 11.57 kB | 64.75 / 13.43 kB |
| Lazy case-study JavaScript raw / gzip | 6.97 / 2.50 kB | 6.97 / 2.50 kB |

Production output increased 19,175 bytes (2.53%). Initial JS gzip increased 3.17 kB and CSS gzip increased 1.86 kB. The inline illustrations add no image requests. In a Chromium scroll inspection, style mutations confirmed that the portrait mask and SVG draw animations played, and layout-shift entries summed to zero while scrolling through the three sections. A 320px stress check also confirmed wrapping for long unbroken expertise and tool labels. This phase measured build output and section scroll behavior. The prior mobile Lighthouse result remains in the Phase 6B.2 record.

ESLint, production build and all 85 unit tests passed. The new tests cover About content and image fallback, eight unique artwork mappings, empty arrays, tool logo error recovery, reduced motion and StrictMode cleanup. Development and production preview both rendered eight expertise cards and eight tools. The design-system route rendered in development. Full and production-only npm audits both reported zero vulnerabilities.


Playwright passed 40 tests, with two intentional skips for Chromium-only screenshot generation.

| Browser | Passed | Skipped |
| --- | ---: | ---: |
| Chromium 159 | 14 | 0 |
| Firefox 159 | 13 | 1 |
| WebKit 27.2 | 13 | 1 |

The responsive matrix covered 320, 375, 425, 768, 1024, 1280, 1440 and 1920px, including a 768 × 390 viewport. Both the full-homepage and focused mobile axe scans returned zero tagged WCAG A/AA violations in all three engines. Tests covered normal and reduced motion, spotlight reset, hero anchors, the Tools hash and Expertise active state, mobile menu Escape and focus, case-study navigation, project filters, certificate dialogs, demo noindex and production route guards. The redesigned section test recorded no page or console errors and verified the local portrait and tool images.

Phase 6B.3 is complete. Phase 6B.4 is the next redesign stage and requires approval.


## Phase 6B.4 Professional Journey, Selected Work and Case Studies

The baseline used equal role panels with small dates and four equal-width project cards. The previous project illustrations included dashboard-like layouts. The new career spread places dates beside a scroll-driven rail with diamonds and role illustrations. Selected Work uses lead, editorial, compact and wide layouts with abstract original artwork, stable numbering and immediately updated filters. Pointer illumination and image zoom are local to each card.

Case studies use dark, artwork-led introductions and light long-form chapters. Available industry, platform, role, category and duration values live in the metadata strip. The body preserves objectives, strategy, execution and learnings. Demo studies show a brief verified-results notice. Related work promotes a same-category alternative when available and excludes the current project.

A scoped ScrollTrigger applies a transform to the career rail fill and to the case-study reading bar. Separate entrance timelines introduce dates, artwork, content and approved gallery figures. Reduced motion retains a visible static rail and removes the reading bar and entrances. Project case-study links have title-specific accessible names and each detail route focuses its main landmark. Optional data is omitted gracefully and failed art retains its reserved space.

### Phase 6B.4 verification

| View | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| Career timeline | [Before](phase-6b-reports/journey/before/experience-375.png) · [After](phase-6b-reports/journey/after/experience-375.png) | [Before](phase-6b-reports/journey/before/experience-768.png) · [After](phase-6b-reports/journey/after/experience-768.png) | [Before](phase-6b-reports/journey/before/experience-1440.png) · [After](phase-6b-reports/journey/after/experience-1440.png) |
| Selected Work | [Before](phase-6b-reports/journey/before/projects-375.png) · [After](phase-6b-reports/journey/after/projects-375.png) | [Before](phase-6b-reports/journey/before/projects-768.png) · [After](phase-6b-reports/journey/after/projects-768.png) | [Before](phase-6b-reports/journey/before/projects-1440.png) · [After](phase-6b-reports/journey/after/projects-1440.png) |
| Case study | [Before](phase-6b-reports/journey/before/case-study-375.png) · [After](phase-6b-reports/journey/after/case-study-375.png) | [Before](phase-6b-reports/journey/before/case-study-768.png) · [After](phase-6b-reports/journey/after/case-study-768.png) | [Before](phase-6b-reports/journey/before/case-study-1440.png) · [After](phase-6b-reports/journey/after/case-study-1440.png) |

| Desktop state | Before | After |
| --- | --- | --- |
| Full homepage | [Before](phase-6b-reports/journey/before/homepage-1440.png) | [After](phase-6b-reports/journey/after/homepage-1440.png) |
| Project hover | [Before](phase-6b-reports/journey/before/project-hover-1440.png) | [After](phase-6b-reports/journey/after/project-hover-1440.png) |
| Filtered work | [Before](phase-6b-reports/journey/before/projects-filtered-1440.png) | [After](phase-6b-reports/journey/after/projects-filtered-1440.png) |
| Related work | [Before](phase-6b-reports/journey/before/related-1440.png) | [After](phase-6b-reports/journey/after/related-1440.png) |

The visual review led to a denser case-study metadata strip, a smaller secondary recommendation and a dark continuation beneath the floating case-study navigation. Long case titles still span several lines on narrow phones. The monochrome SVGs establish the project themes while real photography and approved campaign artifacts are pending.

The baseline was rebuilt and passed lint and all 85 unit tests. Earlier Phase 7 and Phase 6B results remain documented. The open manual screen-reader check remains part of final regression testing.


| Build output | Phase 6B.3 baseline | Phase 6B.4 |
| --- | ---: | ---: |
| Total production files | 775,724 bytes | 787,620 bytes |
| Initial JavaScript raw / gzip | 465.80 / 153.31 kB | 467.36 / 153.99 kB |
| Lazy case-study JavaScript raw / gzip | 6.97 / 2.50 kB | 6.16 / 2.38 kB |
| CSS raw / gzip | 64.75 / 13.43 kB | 72.69 / 14.91 kB |

Total build size increased by 11,896 bytes (1.53%). Initial JavaScript gzip increased by 0.68 kB, and the separate case-study chunk remains lazy loaded. All artwork is served locally. A settled Chromium comparison recorded no layout-shift entries during equivalent scrolls through the homepage sections and representative case study in either build. A first run that immediately scrolled from a deep link recorded a 0.035 homepage shift. The follow-up deep-link run recorded no shift in either build. A long unbroken headline also wrapped within a 320px case-study viewport.

ESLint, the production build and all 96 unit tests passed. The 11 new tests cover role order and optional fields, stable project numbering, filter switching and empty state, art and gallery fallbacks, verified zero values, every demo case-study entry, alternatives and scroll-context cleanup. Both dependency audits reported zero vulnerabilities. The case study rendered in development and production preview.


Playwright passed 52 tests with two intentional Chromium-only screenshot skips.

| Browser | Passed | Skipped |
| --- | ---: | ---: |
| Chromium 159 | 18 | 0 |
| Firefox 159 | 17 | 1 |
| WebKit 27.2 | 17 | 1 |

The three engines passed the 320, 375, 425, 768, 1024, 1280, 1440 and 1920px layout checks, including 768 × 390 landscape. Automated axe scans returned zero tagged WCAG A/AA violations on the homepage, mobile filters and representative case study, including related project navigation. The suite exercised progress and spotlight cleanup, reduced motion, all four direct case studies, browser back and forward, route focus, image loads, filter results, mobile navigation, production route guards and demo noindex. A separate keyboard check activated the Google Ads filter and opened its case study.

The capture set contains 19 before and 19 after screenshots. Full homepage, timeline, project, filtered, case-study and related work captures are available at 375, 768 and 1440px. The desktop spotlight captures use a fine pointer.

Phase 6B.4 is complete. Phase 6B.5 is the next redesign stage and awaits approval.


## Phase 6B.5 Credentials, Education, Contact and Footer

The baseline used three equal certificate cards followed by a standalone fourth, two boxed education cards, and a light contact information panel separated from a small footer. The redesigned gallery uses a larger lead credential, fine mats, issuer labels, and an original geometric mark. The certificate artwork remains the local neutral placeholder. The dark native dialog has a sticky close control, bounded image preview, and approved verification or local PDF links when configured.

Education uses numbered, border-separated rows with optional date, specialization and coursework fields and an original open-book graphic. Contact uses a two-line Manrope headline, a teal gradient accent, and a grid with original orbit geometry. The existing animation-frame spotlight follows a fine pointer on larger viewports. The contact rows and circular social links render only for valid configured details. A consistent local PDF validation rule handles resume actions in the desktop navigation, mobile menu, Hero and Contact.

The shared footer continues the Deep Navy surface and adds a responsive outline wordmark, ruled navigation and a circular back-to-top control. Heading, graphic and wordmark entrances are finite and respect reduced motion. Native modal focus and scroll state are restored on close. Keyboard back-to-top moves focus to the skip link and preserves the existing motion preference.

### Phase 6B.5 verification

| View | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| Credentials | [Before](phase-6b-reports/closing/before/certifications-375.png) · [After](phase-6b-reports/closing/after/certifications-375.png) | [Before](phase-6b-reports/closing/before/certifications-768.png) · [After](phase-6b-reports/closing/after/certifications-768.png) | [Before](phase-6b-reports/closing/before/certifications-1440.png) · [After](phase-6b-reports/closing/after/certifications-1440.png) |
| Certificate preview | [Before](phase-6b-reports/closing/before/dialog-375.png) · [After](phase-6b-reports/closing/after/dialog-375.png) | [Before](phase-6b-reports/closing/before/dialog-768.png) · [After](phase-6b-reports/closing/after/dialog-768.png) | [Before](phase-6b-reports/closing/before/dialog-1440.png) · [After](phase-6b-reports/closing/after/dialog-1440.png) |
| Education | [Before](phase-6b-reports/closing/before/education-375.png) · [After](phase-6b-reports/closing/after/education-375.png) | [Before](phase-6b-reports/closing/before/education-768.png) · [After](phase-6b-reports/closing/after/education-768.png) | [Before](phase-6b-reports/closing/before/education-1440.png) · [After](phase-6b-reports/closing/after/education-1440.png) |
| Contact | [Before](phase-6b-reports/closing/before/contact-375.png) · [After](phase-6b-reports/closing/after/contact-375.png) | [Before](phase-6b-reports/closing/before/contact-768.png) · [After](phase-6b-reports/closing/after/contact-768.png) | [Before](phase-6b-reports/closing/before/contact-1440.png) · [After](phase-6b-reports/closing/after/contact-1440.png) |
| Footer | [Before](phase-6b-reports/closing/before/footer-375.png) · [After](phase-6b-reports/closing/after/footer-375.png) | [Before](phase-6b-reports/closing/before/footer-768.png) · [After](phase-6b-reports/closing/after/footer-768.png) | [Before](phase-6b-reports/closing/before/footer-1440.png) · [After](phase-6b-reports/closing/after/footer-1440.png) |
| Case-study footer | [Before](phase-6b-reports/closing/before/case-footer-375.png) · [After](phase-6b-reports/closing/after/case-footer-375.png) | [Before](phase-6b-reports/closing/before/case-footer-768.png) · [After](phase-6b-reports/closing/after/case-footer-768.png) | [Before](phase-6b-reports/closing/before/case-footer-1440.png) · [After](phase-6b-reports/closing/after/case-footer-1440.png) |
| Full homepage | [Before](phase-6b-reports/closing/before/homepage-375.png) · [After](phase-6b-reports/closing/after/homepage-375.png) | [Before](phase-6b-reports/closing/before/homepage-768.png) · [After](phase-6b-reports/closing/after/homepage-768.png) | [Before](phase-6b-reports/closing/before/homepage-1440.png) · [After](phase-6b-reports/closing/after/homepage-1440.png) |

[Desktop contact spotlight](phase-6b-reports/closing/after/contact-spotlight-1440.png)

Visual review increased backing contrast behind the contact notice and loosened the wordmark tracking. The four demo credentials deliberately repeat the same illustration, and the contact panel currently contains only its demo notice because approved links and the resume are pending. Longer names can wrap the outlined signature onto a second line.


| Build output | Rebuilt Phase 6B.4 baseline | Phase 6B.5 |
| --- | ---: | ---: |
| Total production files | 787,853 bytes | 799,279 bytes |
| Initial JavaScript raw / gzip | 467.36 / 153.99 kB | 468.53 / 154.75 kB |
| CSS raw / gzip | 72.92 / 14.92 kB | 83.17 / 16.73 kB |
| Lazy case-study JavaScript raw / gzip | 6.16 / 2.38 kB | 6.16 / 2.38 kB |

Total production output grew by 11,426 bytes (1.45%). Initial JavaScript gzip grew by 0.76 kB. Chromium layout-shift checks on the Experience and Contact deep links and the representative case study recorded initial values below 0.001 in both builds, followed by zero scroll-time shift. The prior 0.035 deep-link observation did not recur. Development stress fixtures at 320px verified wrapping for a long profile signature, a long email address, and an unbroken academic title.

Baseline lint, production build and 96 unit tests passed. Final lint, production build and 105 unit tests passed. The final tests include safe link gating, the local PDF rule, native dialog focus restoration and scroll cleanup, and missing asset and content handling. Full and production-only dependency audits found zero vulnerabilities. The homepage rendered in the development server and the production preview. Manual screen-reader verification remains open.


The full Playwright run reported 60 passed, two intentional Chromium-only screenshot skips, and one Firefox page crash during the mobile case-study axe evaluation. A fresh Firefox worker reran that test successfully with zero violations. Across the full run and isolated rerun, 61 distinct checks passed.

| Browser | Passed in full run | Intentional skips | Isolated rerun |
| --- | ---: | ---: | --- |
| Chromium 159 | 21 | 0 | — |
| Firefox 159 | 19 | 1 | 1 passed after page crash |
| WebKit 27.2 | 20 | 1 | — |

The eight widths from 320 to 1920px passed in each browser, including 768 × 390 landscape. Axe passed on the homepage, native preview, closing sections and case-study page, with the separate mobile case-study rerun recorded above. Keyboard checks covered native dialog entry, Tab and Shift+Tab containment, Escape, focus restoration, footer anchors, and back-to-top. The snapshot index contains 21 baseline and 22 final captures.

Phase 6B.5 is complete. The Phase 6B.6 implementation and verification follow.

## Phase 6B.6 Final Motion and Creative Polish

The final motion pass adds a short, non-blocking opacity and 4px vertical entrance when the route pathname changes. The first render and hash-only navigation do not animate. Reduced-motion preferences bypass the entrance, and the scoped GSAP context reverts an interrupted transition without changing route focus, browser history, or scroll handling.

Project-card arrows use the existing magnetic pointer hook on a decorative wrapper; only the arrow moves, while the link keeps its full, fixed hitbox. Pointer-exit and unmount cleanup are covered. The Expertise bento changes to two columns at 375px and keeps a one-column layout at 320px; artwork and copy remain intact.

### Phase 6B.6 Visual Review

Baseline and final screenshots were captured from the production preview with reduced motion enabled, at exact 375px, 768px, and 1440px viewport widths. All rendered images were checked as loaded.

| Page | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| Homepage | [Before](phase-6b-reports/final-polish/before/homepage-375.png) · [After](phase-6b-reports/final-polish/after/homepage-375.png) | [Before](phase-6b-reports/final-polish/before/homepage-768.png) · [After](phase-6b-reports/final-polish/after/homepage-768.png) | [Before](phase-6b-reports/final-polish/before/homepage-1440.png) · [After](phase-6b-reports/final-polish/after/homepage-1440.png) |
| Case study | [Before](phase-6b-reports/final-polish/before/case-study-375.png) · [After](phase-6b-reports/final-polish/after/case-study-375.png) | [Before](phase-6b-reports/final-polish/before/case-study-768.png) · [After](phase-6b-reports/final-polish/after/case-study-768.png) | [Before](phase-6b-reports/final-polish/before/case-study-1440.png) · [After](phase-6b-reports/final-polish/after/case-study-1440.png) |

### Phase 6B.6 Verification

ESLint passed. Vitest passed all 106 tests. The production build passed; full and production-only `npm audit` each reported zero vulnerabilities. The serial Playwright suite passed 70 checks across Chromium, Firefox, and WebKit, with two intentional screenshot-only skips. Responsive checks covered 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px. Automated axe scans, route lifecycle and interruption, reduced motion, magnetic-arrow hitbox stability, and pointer cleanup passed.

The build output is 801,181 bytes, 1,902 bytes (0.24%) above Phase 6B.5. Initial JavaScript is 469.07 kB raw / 153.84 kB gzip; CSS is 84.50 / 16.95 kB; and lazy case-study JavaScript is 6.19 / 2.39 kB. No dependencies were added. Lighthouse and manual screen-reader testing were not repeated; the previously documented Lighthouse results and screen-reader limitation remain unchanged.

Phase 6B.6 is complete. The subsequent Phase 7R final regression found and corrected a phone-width Expertise heading-wrap issue; see the [Phase 7R report](phase-7r-report.md). Phase 7R does not change the recorded 6B.6 implementation or its original test results.


## Phase 7T Client-approved Luxury Theme Migration

The active theme now uses the client-approved Wine Red `#722F37`, Ivory `#F5F0E6`, and Black `#191716` palette. Shared tokens, section surfaces, local SVG artwork, Canvas colors, spots/glows, navigation, controls, credential UI, case studies, footer, favicon, and development design-system preview were migrated. The full-width Hero and its existing pointer-driven Canvas remain in place. The profile illustration, eight skill illustrations, demo data, route behavior, font preloads, animations, cleanup, and reduced-motion behavior are retained.

The standard build now uses a root base path, while Pages mode retains `/Kartik-Malusare-Protfolio/`; React Router follows `import.meta.env.BASE_URL` in both. This repairs the root preview and keeps the existing Pages workflow compatible.

See [the theme migration report](theme-migration-report.md) for actual test results, known WebKit preload warnings, contrast checks, and before/after screenshots. Phases 8 and 9 remain on hold.
