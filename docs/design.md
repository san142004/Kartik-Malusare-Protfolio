# Design System

## Design Philosophy

The portfolio should feel premium, minimal, editorial, and professional. It should communicate credibility and specialization without visual clutter or aggressive sales tactics.

The site is not an agency landing page and must avoid excessive cards, gradients, glassmorphism, neon effects, 3D treatment, and heavy motion.

## Color Palette

| Role | Color | Hex |
|---|---|---|
| Midnight Navy | Primary dark | `#101C2C` |
| Teal | Accent | `#16B8A6` |
| Warm Ivory | Light primary | `#F3EBDD` |
| Dark Surface | Navy surface | `#1C2D40` |
| Pure White | Surface/text | `#FFFFFF` |
| Muted Text | Secondary text | `#94A3B8` |
| Dark Teal | Accessible teal on light surfaces | `#087F73` |
| Light Border | Dividers/borders | `#D9D2C6` |
| Soft Ivory | Alternate light surface | `#FBF8F3` |

## Color Usage

- Navbar, hero, experience, projects, and footer: Midnight Navy.
- About and expertise: Warm Ivory.
- Tools and education: Soft Ivory.
- Certifications and contact: Warm Ivory.
- Use dark teal instead of bright teal when text or meaningful controls require stronger contrast on light backgrounds.
- Verify all palette combinations against WCAG AA rather than assuming accessibility.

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

- Navbar: compact sticky navy header with clear active sections.
- Hero: strong navy-to-navy treatment with restrained teal accents and professional portrait.
- About: warm ivory editorial biography.
- Expertise: warm ivory grid or structured list.
- Tools: soft ivory set of recognizable tool marks.
- Experience: navy vertical timeline with clear milestones.
- Projects: navy section with refined thumbnails and concise metadata.
- Certifications: warm ivory previews and verified external links.
- Education: soft ivory structured timeline or cards.
- Contact: warm ivory, no lead-generation treatment.
- Footer: navy completion area with navigation and social links.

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
