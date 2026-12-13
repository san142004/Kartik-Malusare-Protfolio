# Performance and Bundle Report

## Phase 7T production measurements

Clean root build output was 807,077 bytes, up 5,335 bytes (0.67%) from 7R. Sizes below are decimal kB from Vite.

| Asset | 7R raw / gzip | 7T raw / gzip |
| --- | ---: | ---: |
| Initial JS | 469.07 / 153.84 | 471.23 / 155.16 |
| CSS | 84.93 / 17.01 | 87.97 / 17.21 |
| Lazy case JS | 6.19 / 2.39 | 6.19 / 2.40 |

Lighthouse 13.7 ran against the root production preview. Two installed Chrome runs per configuration gave the following medians. Accessibility and Best Practices were 100 throughout. SEO was 66 with intentional noindex.

| Page | 7R perf | 7T runs | 7T median | LCP ms | TBT ms | CLS | Speed Index ms |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| Mobile home | 91.5 | 86, 79 | 82.5 | 1354 | 686 | 0 | 2422 |
| Mobile e-commerce | 98 | 88, 98 | 93 | 2377 | 249 | 0 | 2320 |
| Desktop home | 100 | 100, 99 | 99.5 | 252 | 80 | 0.00045 | 869 |
| Desktop e-commerce | 100 | 100, 100 | 100 | 617 | 14 | 0 | 857 |

Mobile home missed 90. Median blocking time rose from 284.5 ms to 686 ms despite faster LCP. The longest tasks attributed to initial JS were 418 and 618 ms in the two runs. The mobile case also had variable blocking time (420 and 77.5 ms). These traces do not isolate a particular component. Initial JS grew 1.32 kB gzip since 7R, of which about 0.07 kB came after the starting Wine Red snapshot. Local font preloads and animations remain enabled.

An additional Playwright Chromium run scored 64, 67, 67 and 74 in the same row order. Its longest tasks were unattributed, including 4,762 ms on mobile home and 2,575 ms on the mobile case without the Hero. The browser spread limits causal conclusions. Keep the mobile regression open for profiling. Local JSON in `reports/phase-7t/` uses `-chrome` and `-chrome2` for installed Chrome and no suffix for bundled Chromium. These are lab measurements.

## Baseline and Final Build

Run:

- `npm run build`
- `npm run preview`

The Phase 6 baseline and final build measurements were output-size totals, not transfer-size measurements:

- Phase 6 baseline: 1,356,854 bytes
- Phase 6 final: 1,358,965 bytes
- Change: +2,111 bytes

Phase 7 baseline build assets are measured from the Vite production output. The initial JavaScript, CSS, font, and image transfer sizes must be measured separately through Lighthouse or browser network tools.

## Optimization Decisions

- ProjectDetails is route-lazy-loaded.
- Design-system code remains development-only.
- Fonts are imported from Latin subsets instead of general subsets.
- Profile and below-the-fold images use explicit dimensions.
- The likely profile LCP image uses async decoding and high fetch priority.
- GSAP is centralized and reduced-motion behavior prevents unnecessary reveal work.
- No smooth-scroll library or additional animation runtime was introduced.

## Lighthouse

Lighthouse and Core Web Vitals measurements must be recorded when tooling and a stable preview are available. Total Blocking Time is only a lab diagnostic and not a direct INP field measurement.

## Phase 7 Lighthouse Results

Mobile Lighthouse homepage baseline:

- Performance: 77
- Accessibility: 100
- Best Practices: 100
- SEO: 66
- LCP: 2.6 seconds
- TBT: 780 ms
- CLS: 0.001

Mobile Lighthouse homepage final:

- Performance: 80
- Accessibility: 100
- Best Practices: 100
- SEO: 66
- LCP: 2.2 seconds
- TBT: 790 ms
- CLS: 0

Mobile Lighthouse case study:

- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 66
- LCP: 2.3 seconds
- TBT: 150 ms
- CLS: 0

Desktop Lighthouse homepage:

- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 66
- LCP: 0.2 seconds
- TBT: 130 ms
- CLS: 0.001

The mobile homepage did not reach the 90 performance target. Preloading the profile asset improved LCP from 2.6s to 2.2s. TBT remained dominated by initial JavaScript work and GSAP initialization in the current architecture. The SEO score is intentionally reduced by demo noindex directives.

Reports are stored under `reports/performance/`.

## Phase 6B.6 Build Output

The final Phase 6B.6 production build produced 801,181 bytes across `dist`. Vite reported:

| Asset | Raw | Gzip |
| --- | ---: | ---: |
| Initial JavaScript | 469.07 kB | 153.84 kB |
| CSS | 84.50 kB | 16.95 kB |
| Lazy case-study JavaScript | 6.19 kB | 2.39 kB |

Compared with the Phase 6B.5 output (799,279 bytes), the total build grew by 1,902 bytes (0.24%). No Lighthouse run was repeated for this motion and layout polish; the existing Phase 7 and Phase 6B measurements above remain unchanged.

## Phase 7R Final Regression Measurements

The production build includes local WOFF2 preloads for the Inter 400 and Manrope 700 faces used immediately on page entry. The shared HTML shell no longer preloads the profile image on every route; the homepage image retains high fetch priority. The final build output and key transfer sizes are:

| Asset | Raw | Gzip |
| --- | ---: | ---: |
| Initial JavaScript | 469.07 kB | 153.84 kB |
| CSS | 84.93 kB | 17.01 kB |
| Lazy case-study JavaScript | 6.19 kB | 2.39 kB |
| Entire `dist` output | 801,742 bytes | — |

Two Lighthouse 13.7 runs were captured per page/device before the final phone-only heading reflow. Their median results are retained here; that last CSS-only layout refinement was covered by the final cross-browser regression rather than a new Lighthouse run.

| Page/device | Perf. | A11y | Best practices | SEO | LCP | CLS | TBT | Speed Index |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, mobile | 91.5 | 100 | 100 | 66 | 2,347 ms | 0 | 284.5 ms | 1,777 ms |
| Case study, mobile | 98 | 100 | 100 | 66 | 2,321.5 ms | 0 | 27.5 ms | 1,549 ms |
| Homepage, desktop | 100 | 100 | 100 | 66 | 247 ms | 0.0001 | 48.5 ms | 593.5 ms |
| Case study, desktop | 100 | 100 | 100 | 66 | 590.5 ms | 0 | 0 ms | 577.5 ms |

The mobile homepage exceeds the 90 performance target in these local lab runs. TBT is a lab diagnostic, not field INP. SEO 66 is expected while `noindex` and robots disallow rules protect unapproved demo content. The CLS sampling and Lighthouse files are local evidence under `reports/phase-7r/`; that directory is git-ignored.
