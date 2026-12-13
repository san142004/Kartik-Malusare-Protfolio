# Design System

## Cinematic portfolio

The owner’s 3D redesign brief supersedes the Phase 7T palette for the active site. The previous palette and visual comparisons remain in the [migration report](theme-migration-report.md). Historical phase notes below describe their original implementations.

Keep the portfolio readable for recruiters. Use near-black `#050912` and navy `#091321` backgrounds, raised navy `#102137` panels, teal `#56F3D4` highlights, cyan `#61DCFF` and violet `#A498FF`. Body copy uses `#BED0E6` or brighter. Maintain 4.5:1 contrast for normal text and 3:1 for large text and meaningful control boundaries. Brand marks use separate local SVGs.

Use the semantic roles in `src/index.css` and the composition rules in `src/styles/cinematic.css`. Some legacy variable names remain for component compatibility. The floating header scrolls out of view normally. The Hero uses a CSS perspective camera, real HTML content and one decorative Canvas. GSAP synchronizes the camera, orbital layers, section depth, timeline and particles with native scrolling. Reduced motion keeps all content and the final campaign values visible without animation.

The portfolio uses a KM monogram until approved photography is available. The dashboard compares reach with impressions for the same campaign. Do not turn a single snapshot into an invented time series. Show reported results separately from credentials or independently verified metrics.

## Typography

- Headings: Manrope.
- Body: Inter.
- Establish a clear heading hierarchy with consistent line heights.
- Optimize heading scale by breakpoint rather than shrinking desktop styles universally.
- Avoid text-heavy cards or long all-caps blocks.

## Spacing System

Use a consistent Tailwind spacing scale. Increase section spacing on larger screens while preserving readable mobile rhythm. Align content to a shared maximum-width container and keep generous whitespace between major sections.

## Layout Guidelines

- Mobile-first responsive grid.
- One-column mobile layouts.
- Use editorial two-column layouts only where they improve hierarchy.
- Prefer restrained borders and subtle shadows over heavy cards.
- Use rounded shapes only where practical and avoid excessive rounding.
- Maintain consistent image ratios and content alignment.

## Responsive Breakpoints

Test at 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px.

Requirements:

- No horizontal overflow.
- Comfortable touch targets.
- Responsive images and typography.
- Adaptive grids and a usable mobile menu.
- Consistent section spacing.

## Component Styling

- Buttons must be understated and professional.
- Cards must be reusable and visually consistent.
- Badges must communicate status or category without noise.
- Social links must be recognizable and keyboard accessible.
- Section headings must share a common hierarchy and spacing pattern.
- Certificate previews must remain visually accessible.

## Section-Wise Design

- Navbar: translucent Black capsule, Ivory links, and Soft Rose active indicators.
- Hero: full-width Deep Black Canvas waves in Wine Red, with Rose particles and Ivory typography.
- About: Ivory editorial biography and retained local profile illustration.
- Expertise: Black/Charcoal bento grid with Soft Rose original SVG artwork.
- Tools: Black ecosystem with Wine Red hub and Rose connectors.
- Experience: Ivory timeline with Wine Red progress and dark cards.
- Projects: Black and Deep Wine gallery with recolored original local SVG artwork.
- Case studies: Black cinematic headers, Wine metadata, and Ivory chapters.
- Certifications and Education: Ivory editorial surfaces with Black typography.
- Contact: Wine Red to Deep Wine with Ivory typography.
- Footer: Black completion area with Ivory text and Soft Rose wordmark.

## Animation Guidelines

Permitted motion includes:

- Page entrance fade.
- Hero heading stagger.
- Profile image entrance.
- Subtle background motion.
- Scroll reveals.
- Refined expertise and project hover effects.
- Experience timeline reveal.
- Smooth navigation.

Prefer opacity and transform. Avoid layout shifts, scroll hijacking, continuous unnecessary loops, and delayed access to important content. Always respect reduced-motion preferences.

## Accessibility Requirements

- Target WCAG 2.2 AA.
- Use semantic elements and logical headings.
- Add skip-to-content navigation.
- Provide visible focus states.
- Use descriptive image alt text.
- Give icon-only controls accessible names.
- Keep mobile navigation keyboard operable and manage menu focus.
- Use text alternatives for chart data.
- Do not rely on color alone to communicate state.

## Visual Consistency Rules

- Reuse shared components and design tokens.
- Keep image treatment consistent.
- Keep section rhythm predictable.
- Restrict teal to accents and meaningful emphasis.
- Do not introduce unrelated visual styles during later phases.

## Phase 1 Design Implementation

- Tailwind theme tokens define the approved palette, typography, borders, radius, and shadow values.
- Inter and Manrope are locally bundled with system fallbacks.
- The reusable UI primitives include Button, Container, Section, SectionHeading, Card, Badge, and SocialLinks.
- The development preview is available at `/dev/design-system`.
- Accessible focus rings, reduced-motion styles, selection styles, scrollbar-safe layout rules, and skip navigation are configured.

## Phase 2 Design Implementation

- The navbar uses the Midnight Navy surface, Warm Ivory text, and Teal active indicators.
- The hero uses a two-column desktop composition and a stacked mobile composition.
- About uses a Warm Ivory editorial layout with a local demo image and three restrained focus points.
- Mobile navigation uses comfortable 56px links and a clear accessible close control.

## Phase 3 Design Implementation

- Expertise uses Warm Ivory with four-column desktop, two-column tablet, and mobile-responsive cards.
- Tools uses Soft Ivory and a responsive two- to four-column neutral placeholder grid.
- Experience uses a Midnight Navy timeline with Dark Surface cards, Teal markers, and wrapped skill badges.

## Phase 4 Design Implementation

- Featured projects use a Midnight Navy section with two-column desktop cards and one-column mobile cards.
- Project filters use accessible pressed states and Teal selection styling.
- Case-study headers use Midnight Navy and editorial content uses Warm Ivory.
- Project thumbnails use consistent 16:10 local SVG placeholders.

## Phase 5 Design Implementation

- Certifications use Warm Ivory, Soft Ivory cards, accessible Teal accents, and a neutral certificate placeholder.
- Education uses a Soft Ivory compact editorial grid.
- Contact uses Warm Ivory and hides all unavailable contact items.
- The footer uses Midnight Navy, restrained quick navigation, and a contained back-to-top control.

## Phase 7 Accessibility Contrast Adjustment

- Supporting dark-teal text was changed to `#05665F` for improved contrast on warm and soft light surfaces.
- Dark-section eyebrow and highlight text use Teal `#16B8A6` instead of dark teal.
- Automated axe scans pass for the homepage in reduced-motion mode across Chromium, Firefox, and WebKit.

## Phase 6 Motion and Polish

- Hero entrance completes through short opacity and transform reveals.
- The hero background uses a static grid and one finite teal-glow float animation.
- Cards, timeline items, projects, certifications, education, and contact sections use restrained reveal stagger.
- Project thumbnails and back-to-top controls use small transform transitions.
- Reduced-motion preferences disable entrance movement, stagger, decorative motion, scaling, and smooth anchor scrolling.

## Phase 6B.1 Premium Creative System

- Creative direction: Cinematic Luxury Ã— Digital Intelligence; the personal-portfolio purpose and approved core palette remain unchanged.
- Added Deep Navy `#080F19`, Luminous Teal `#5EEAD4`, supporting Deep Teal `#087F73`, semantic material/text/focus/glow/gradient/shadow tokens, and responsive type-size tokens. The Phase 7 contrast-adjusted text accent remains `#05665F`.
- Manrope and Inter remain locally bundled. A system mono stack supports section numbering and technical labels.
- `SectionHeading` supports optional numbers, accent words, split editorial layout, and dark/light variants while retaining existing props.
- `Button` retains established variants and loading/disabled behavior with clearer hover, shine, press, and focus treatment.
- `PremiumIcon` and `Monogram` provide consistent, accessible presentation without client-specific or official platform-logo imitation.
- `Card` retains old variants and adds cinematic, editorial, glass, and reduced-motion-safe spotlight surfaces. Cards remain informational unless existing markup makes them interactive.
- The navbar is a floating, translucent sticky capsule; the accessible mobile menu is full-height, numbered, scrollable, and safe-area aware.
- Glass is reserved for navigation and focused overlays; motion is brief, optional, and uses existing GSAP/configuration.
- The development preview remains development-only at `/dev/design-system`.
- See [Phase 6B redesign record](phase-6b-redesign.md) for audit findings, screenshots, and verification.


## Phase 6B.2 Cinematic Hero

The homepage opens on a Deep Navy stage that extends behind the existing floating navbar. Manrope sets a three-line editorial headline in Warm Ivory and signature teal, followed by the professional designation and concise specialization copy. The monospace eyebrow, demo label, and specialization strip provide a quieter second scale. The original local profile illustration sits inside an offset double arch, framed by two SVG ellipses, technical rings, a targeting mark, and a small abstract signal. The signal has no scale or campaign data.

At desktop widths the portrait and type share the stage asymmetrically. Tablet retains the side-by-side composition with a shorter stage and fewer marks. Below 768px the copy and actions precede the portrait and the footer wraps naturally. The layout uses a minimum height on larger screens and can grow when viewport height is short. The placeholder remains visually illustrative until Phase 8 supplies the approved portrait. The final photograph will need a crop and focal-point review.


## Phase 6B.3 Editorial Sections

The About section uses a Warm Ivory editorial spread, a two-part Manrope headline, an offset portrait frame, and a numbered list of professional focus points. On mobile the headline leads, followed by the captioned portrait, biography, and focus list.

The Deep Navy Expertise grid gives Performance Marketing a double-width lead tile on larger screens. Meta Ads and Google Ads sit alongside it. Compact and horizontal supporting tiles give all eight skills an individual composition. The artwork uses the approved teal palette for abstract bars, networks, search intent, targeting, segmentation, analytics, comparison, and radar. These drawings carry no campaign measurements.

Tools uses a Midnight Navy backdrop and a central orbit surrounded by category rails. The layout becomes a top hub and vertical connected groups on smaller screens. Tool names and categories stay visible during pointer interaction. The portrait and tool logos use the existing neutral assets pending Phase 8 approvals.


## Phase 6B.4 Career and Selected Work

The career rail sets large dates opposite offset role panels, with a diamond at each entry and distinct optimization, campaign-flow and research illustrations. The selected work gallery pairs the lead project with larger art, two differently sized supporting cards and a horizontal closing card. The four original SVGs depict retail, search intent, audience and measurement concepts in the existing palette.

Case studies pair an oversized dark header and artwork with numbered Warm Ivory and Soft Ivory chapters. A metadata strip shows available facts, and the final dark panel makes the next project prominent beside a smaller alternative. On mobile the case-study text and cards stack, and metadata wraps into fewer columns.


## Phase 6B.5 Closing Sections

The Warm Ivory credential gallery leads with a horizontal certificate spread and smaller framed entries beneath it on desktop. The existing illustrative artwork stays intact. An abstract geometric mark decorates the gallery heading, and the dark native preview gives the credential image a dedicated reading surface.

Education uses numbered lines on Soft Ivory with an original open-book drawing. Contact opens a Deep Navy closing spread with oversized two-line display type, a low-opacity grid, and orbital linework. The shared footer continues that surface with a monogram, a compact navigation grid, and an outlined profile name. The name wraps at small widths and can use additional lines for longer client names.

## Phase 6B.6 Motion and Responsive Finish

Route changes use a brief opacity and 4px vertical entrance; first render and hash-only navigation remain static. The transition respects reduced motion and reverts safely if navigation changes before completion. Project-card arrows shift subtly on fine-pointer desktops while their links retain fixed hitboxes. Expertise tiles form two columns from 375px and retain a single column at 320px, with artwork and copy remaining readable.

## Phase 7R Responsive Refinement

- On phone widths through 639px, supporting Expertise headings use the full available copy width instead of sharing a narrow row with the icon; their artwork stacks below. At 320px the featured heading uses a slightly smaller size. These adjustments prevent mid-word breaks while retaining the one-column tile grid at 320px and two columns from 375px.


## Phase 7T Client Palette Migration

The client replaced the prior Navy/Teal direction with the approved Wine Red, Ivory, and Black palette. The migration recolors shared UI, all portfolio sections, inline graphics, local SVG artwork, Canvas waves, spotlights, and hover states while preserving layout, route behavior, animation timing, reduced-motion handling, locally bundled Manrope/Inter fonts, and all demo-content safeguards. Phase 8 and Phase 9 remain on hold. See [the theme migration report](theme-migration-report.md) for verification and screenshot evidence.
