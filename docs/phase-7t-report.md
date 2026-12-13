# Phase 7T visual QA and regression report

13 December 2026 · Local production previews · Demo content

## Starting point

The working tree already contained the Wine Red migration, updated favicon and illustrations, Pages configuration and a full-width animated Hero. The Hero had a single copy area with a full-section Canvas and no profile card or orbit. About still used its masked profile image. These features were inspected before refinement. The comparison images start with the existing Wine Red version.

## Changes

- Restored the undefined muted-ivory channel token that invalidated borders on the Hero footer, pause button and Tools. Added Black browser chrome metadata and replaced residual slate utilities on the design reference page.
- Lightened the heading gradient from Soft Rose to Ivory. Strengthened Hero control edges, secondary action backing and keyboard focus. Kept the established type scale, section layouts and dark-to-light transitions.
- Separated the rose particles from the wave stroke and adjusted the wine lighting. Canvas reads CSS channels on mesh creation. Inactive pointer lighting avoids repeated style writes. A disposal guard prevents queued observer callbacks from restarting an unmounted loop.
- Switched small Contact copy to Ivory and gave the selected Work filter a visible Soft Rose edge. Soft Rose on solid Wine Red is 4.18:1. Ivory on Wine Red is 8.49:1. Soft Ivory on the Rose Wine hover fill is 5.23:1.
- Corrected the Hero test entry URL to resolve relative to Playwright's preview base. Its previous hardcoded Pages path opened the 404 on a root build. No assertion was relaxed.

## Review scope

Inspected the navbar, Hero, About, Expertise, Tools, Experience, Work, case studies, credentials, Education, Contact, footer and 404. The source scan covered CSS channels and variables, utilities, JSX, Canvas, public SVGs and metadata. No old navy or teal color values were found. Compatibility names remain in Badge and PremiumIcon. Original decorative SVGs retain view boxes, inherited strokes and accessibility hiding. The homepage and four project routes had no duplicate DOM IDs in the Chromium sample.

The Hero retains one elapsed-time animation loop, adaptive mesh density, a backing-pixel budget, mouse-only pointer response, visibility and intersection gates, pause/play, reduced motion and static fallback. Cleanup cancels the frame, disconnects both observers and removes listeners. GSAP contexts revert on cleanup. Reviewed existing navigation, shine, magnetic content, spotlight, SVG and image reveals, progress indicators, filters, route transitions and footer motion. The QA did not change the animation libraries or font strategy.

## Responsive and visual evidence

Chromium checked the homepage and all four case studies at 320, 375, 425, 768, 1024, 1280, 1440 and 1920 px plus 667 × 320. No document overflow or out-of-bounds headings, articles, buttons, images or Canvas surfaced in the geometry probe. Image decoding succeeded. The suite also exercises short landscape controls and dialogs.

Local evidence is under the ignored `reports/phase-7t/` directory outside public assets. Use `comparison-{375,768,1440}.png` for side-by-side Hero captures, earlier version on the left. `before/` and `after/` hold matching states. The latter includes homepage, hero, navbar, expertise, tools, experience, projects, case, dialog, contact and footer at each width. `menu-375.png` shows the mobile menu. The navigation switches to desktop at 768 px. The live spotlight is captured on desktop. Static section captures use reduced motion for settled content.

## Regression results

Lint and 105 unit tests passed. Both npm audits found zero vulnerabilities. The initial three-worker browser run had 62 passes, 23 failures and two intentional skips. All 23 passed on a single-worker rerun after correcting the Hero test URL. Combined totals were 85 passes, zero outstanding failures and two skips. See [testing](testing.md) for browser counts and the earlier WebKit preload warning.

Chromium draw instrumentation counted zero frames during each 500 ms offscreen and simulated hidden-document sample. Drawing resumed in both cases. The hidden-document probe dispatched a visibility event with a simulated flag. The offscreen probe used scrolling.

For rendered contrast, the probe hid foreground text and sampled the background pixels beneath its bounds at 375, 768 and 1440 px. It used the darker gradient endpoint for the accent. Sample minima were 6.67:1 for the heading accent, 6.79:1 for the description, 9.35:1 for the primary action, above 7:1 for the outline action and 10.62:1 for the motion glyph. The navbar brand sample was 16.97:1. These are snapshots of animated surfaces. See `contrast-final.log`, `visibility.log`, `matrix.log`, `e2e.log` and `retest.log` under the evidence directory. All eight public SVG files parsed with no duplicate IDs or unresolved local paint references.

## Production and Pages

Both builds passed. The [performance table](performance.md) compares two installed Chrome runs with Phase 7R and includes the separate Chromium diagnostic. Mobile home scored 82.5 against a target of 90. Mobile case scored 93, desktop home 99.5 and desktop case 100. Accessibility and Best Practices scored 100. SEO remained 66 under demo noindex. Root output was 807,077 bytes. Initial JS and CSS were 155.16 and 17.21 kB gzip.

Ran `npm run build -- --mode pages` and `npm run preview -- --mode pages` locally at `/Kartik-Malusare-Protfolio/`. The homepage and all four generated project routes returned 200. Chromium loaded JS, CSS, SVGs, Inter and Manrope with both preloads present. The first probe navigated away before consuming favicon responses. The final probe read the full body and decoded the 64 px SVG on all five routes. No failed requests, resource 404s or unexpected console errors appeared in `pages-final.log`. All pages retained noindex. The workflow, router basename, Pages HTML generation and font plugin were preserved.

## Scope limits

This is browser automation and sampled visual inspection. Physical iOS, manual screen-reader behavior and field performance remain unverified. Automated checks cannot establish complete WCAG compliance. No client content, indexing, public deployment or domain changes were made. Phases 8 and 9 remain on hold pending explicit owner approval.
