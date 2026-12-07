# Testing and Quality Assurance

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
