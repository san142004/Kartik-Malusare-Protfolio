# Phase 7R — Final Regression and Responsive Quality Pass

## Status and Scope

Phase 7R is complete with documented limitations. This pass regressed the existing portfolio after Phase 6B.6, fixed directly observed loading and phone-layout issues, and recorded final test and performance evidence. Demo content and its `noindex, nofollow, noarchive` safeguards remain unchanged. Phase 8 real-content integration and Phase 9 deployment were not started.

## Findings and Changes

- Added production-only local font preloads for Inter 400 and Manrope 700. The Vite build fails explicitly if either emitted WOFF2 asset is missing.
- Removed the unconditional profile illustration preload from the shared HTML shell because it was unused on case-study routes. The homepage hero image retains high fetch priority.
- Fixed narrow-phone Expertise titles that split words between columns. Supporting titles now span the copy width and artwork stacks beneath; at 320px the feature title scales down to fit. The grid remains one column at 320px and two columns from 375px.
- Added cross-browser regression coverage for all four case studies, metadata and demo indexing, image loading, font preloads, mobile navigation, filters, certificate dialog sizing/focus, NotFound, console warnings, and phone-width word wrapping.
- Documented the `vite is not recognized` setup recovery: install dependencies from the repository root with `npm install`, then run `npm run dev`. The local Vite executable is present in this verified workspace.

## Verification

- ESLint passed.
- Vitest passed 106/106 tests.
- Production build passed; `dist` totals 801,742 bytes. Initial JS is 469.07 kB raw / 153.84 kB gzip; CSS is 84.93 / 17.01 kB; lazy case-study JS is 6.19 / 2.39 kB.
- Full and production-only `npm audit` each reported zero vulnerabilities.
- Playwright passed 79 tests with two intentional screenshot-only skips. The serial suite covered Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2; no retries were needed.
- Responsive checks covered 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px. Additional dialog and landscape checks used 667 × 375 and 844 × 390.
- Axe scans passed for the homepage, each case study, the mobile menu, project filters, certificate dialog, and NotFound in the tested states. Keyboard checks covered menu/dialog focus handling, Escape, focus restoration, filters, routing, and back-to-top.
- All eight direct section hashes placed the destination at about 80px below the viewport top, below the sticky header's 72px height.
- Native Chrome 158 and Edge 156 received smoke checks. WebKit automation is not a physical iOS Safari test.

## Lighthouse and Layout Stability

Two Lighthouse 13.7 runs were captured per page/device after the font-preload changes and before the final phone-only heading reflow. The values below are medians. That last CSS-only layout refinement was covered by the final cross-browser suite, not a new Lighthouse run.

| Page/device | Perf. | A11y | Best practices | SEO | LCP | CLS | TBT | Speed Index |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, mobile | 91.5 | 100 | 100 | 66 | 2,347 ms | 0 | 284.5 ms | 1,777 ms |
| Case study, mobile | 98 | 100 | 100 | 66 | 2,321.5 ms | 0 | 27.5 ms | 1,549 ms |
| Homepage, desktop | 100 | 100 | 100 | 66 | 247 ms | 0.0001 | 48.5 ms | 593.5 ms |
| Case study, desktop | 100 | 100 | 100 | 66 | 590.5 ms | 0 | 0 ms | 577.5 ms |

Cold-navigation CLS sampling after font preloads recorded 0 on mobile home, section-hash, and case-study routes; desktop homepage/hash samples were about 0.0001, and the case study was 0. Sampling waited for local fonts and images and did not include user interaction. Lighthouse SEO 66 is expected while the demo remains noindex; it is not a reason to index the site. TBT is a lab diagnostic, not field INP.

## SEO and Security Notes

- Unique route titles and descriptions and one OG title/description per case study were verified.
- No canonical URL is published while the production domain is unapproved. The `robots.txt` disallow rule and noindex metadata remain active.
- Person JSON-LD remains disabled; no fictional sitemap, production URL, or real-content claim was added.
- Source review found no application `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval`, or `Function` execution sink. The `innerHTML` match is test setup only. Credential links use `noopener noreferrer`; local SVGs contain no scripts, inline event handlers, or remote references.
- Dependency audits returned zero known vulnerabilities. This is not a penetration test or a guarantee against unknown vulnerabilities.

## Evidence and Limitations

Screenshots are stored locally under the git-ignored `reports/phase-7r/screenshots/` directory. They cover the homepage at all eight required widths and representative sections and states. The final [320px Expertise](../reports/phase-7r/screenshots/expertise-320.png) and [375px Expertise](../reports/phase-7r/screenshots/expertise-375.png) captures show the corrected headings. Lighthouse JSON is under `reports/phase-7r/lighthouse/`. These ignored artifacts are not included in version control.

Manual screen-reader testing was unavailable, so no complete WCAG conformance claim is made. Physical iOS Safari was not tested. Lighthouse and CLS values are local lab results, not field Core Web Vitals. Route metadata remains client-rendered and can be missed by crawlers that do not execute JavaScript. Real content, indexing, domain configuration, and deployment remain explicitly deferred to Phases 8 and 9.
