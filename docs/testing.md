# Testing and Quality Assurance

## Phase 7T regression

ESLint passed. Vitest passed 105 tests in 13 files, with zero failures or skips. Both npm audits reported zero vulnerabilities. The first production Playwright pass with three workers recorded 62 passes, 23 failures and two intentional screenshot skips. The Hero spec used the repository URL against a root preview. Its setup now resolves the configured base URL. The other failures reached time limits under load. Running `npm run test:e2e -- --last-failed --workers=1` passed all 23. Prefer a single worker on this machine.

| Browser | Passed after rerun | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Chromium | 29 | 0 | 0 |
| Firefox | 28 | 0 | 1 |
| WebKit | 28 | 0 | 1 |

This combines the initial and targeted runs. The WebKit preload warning from the earlier migration did not recur in the successful rerun. The existing axe scans, keyboard checks, touch behavior, reduced motion, Canvas fallback and route checks passed across the combined runs. See [the Phase 7T report](phase-7t-report.md) for the viewport matrix and evidence. Full WCAG conformance remains unverified.

## Unit and Component Testing

- `npm run lint`
- `npm run test`
- `npm run test:watch`

Vitest and React Testing Library cover component behavior, routing foundations, data structure, accessibility states, SEO utilities, and safe URL handling.

## Production Preview

- `npm run build`
- `npm run preview`

The preview server uses port 4173.

## Playwright End-to-End Testing

- `npm run test:e2e`
- `npm run test:e2e:ui`
- `npm run test:e2e:report`

Playwright tests use the production preview and test Chromium, Firefox, and WebKit projects. Reports and traces are written to ignored `test-results/` and `playwright-report/` directories.

## Responsive Matrix

The automated homepage matrix covers 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px. It asserts document width does not exceed viewport width.

## Browser Matrix

Playwright Desktop Chrome, Firefox, and WebKit projects are configured. Native Google Chrome and Microsoft Edge channel testing remains a separate manual step when those channels are explicitly needed.

## Phase 7 Executed Results

- Vitest: 62 of 62 tests passed under Vitest 4.1.12.
- Playwright: 22 passed and 2 screenshot-only projects skipped.
- Chromium: 159.0.8154.6.
- Firefox: 159.0.
- WebKit: 27.2.
- Automated axe homepage scans passed in Chromium, Firefox, and WebKit under reduced-motion mode.
- Responsive overflow assertions passed at 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px.
- Screenshot captures exist under `reports/screenshots/`.

Automated axe scans do not constitute formal WCAG conformance. Screen-reader testing and native Google Chrome/Microsoft Edge channel testing were not performed.

## Accessibility

The end-to-end suite uses axe-core through `@axe-core/playwright` against relevant WCAG A/AA tags. Automated results do not replace manual keyboard, screen-reader, zoom, or reflow review.

## Phase 6B.6 Executed Results

- ESLint passed; Vitest passed all 106 tests.
- Production build passed; full and production-only `npm audit` each reported zero vulnerabilities.
- Playwright ran serially across Chromium, Firefox, and WebKit: 70 passed, with two intentional screenshot-only skips.
- The eight-width matrix (320px through 1920px) passed, including 320px single-column and 375px two-column Expertise layouts.
- Automated axe scans, route transitions/interruption, reduced-motion handling, pointer cleanup, and fixed project-link hitboxes passed.
- Screen-reader verification remains open; no new Lighthouse run was performed for this phase.

## Phase 7R Executed Results

- ESLint passed; Vitest passed all 106 tests; the production build passed.
- Full and production-only `npm audit` each reported zero vulnerabilities.
- Playwright: 79 passed and two intentional screenshot-only skips, serially across Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2. No retries were needed.
- Responsive checks cover 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px. Additional checks cover 667 × 375 and 844 × 390 landscape.
- Axe checks cover the homepage, all four case-study routes, mobile navigation, project filtering, certificate dialog, and NotFound. Keyboard checks cover menu and dialog focus/escape/restoration, filters, route navigation, and back-to-top.
- All eight direct section hashes leave the section below the 72px sticky header (measured at about 80px).
- Native Chrome 158 and Edge 156 were smoke-tested; Playwright WebKit is not a physical iOS Safari test.
- Screen-reader verification remains open. Axe and browser automation do not establish full WCAG conformance.
