# Performance and Bundle Report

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
