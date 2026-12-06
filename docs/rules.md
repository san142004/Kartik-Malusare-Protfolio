# Project Rules

## React Coding Standards

- Use functional React components and hooks.
- Keep components focused and reusable.
- Separate route composition, section composition, reusable UI, and content data.
- Avoid unnecessary state and derived state.
- Clean up event listeners, timers, and GSAP instances.
- Use semantic JSX elements.
- Keep props typed only if project tooling later introduces a type system; the approved stack is JavaScript.

## JavaScript Conventions

- Use clear, descriptive variable and function names.
- Prefer named exports for reusable modules where consistent with the project.
- Use strict equality.
- Avoid unused code and broad fallback values.
- Keep async operations and error states explicit.
- Do not add backend logic.

## Naming Conventions

- React components use PascalCase.
- Hooks use `use...` camelCase names.
- Utility functions use camelCase.
- Data files use lowercase camelCase or the documented names.
- Slugs use lowercase kebab-case.
- IDs must be stable and unique within their data collection.

## Tailwind CSS Standards

- Use Tailwind CSS v4 utilities consistently.
- Prefer reusable components over repeated long utility strings.
- Centralize palette values and design tokens.
- Use responsive modifiers in mobile-first order.
- Do not introduce an unrelated CSS framework.

## Component Reusability

- Extract reusable UI primitives once a repeated interface appears.
- Section components may own section-specific composition.
- UI components must not contain portfolio-specific client data.
- Layout components must not duplicate route-level logic.

## Content Management Rules

- Store content in `src/data/*.js`.
- Mark dummy content clearly.
- Do not invent companies, affiliations, achievements, certifications, metrics, or client details.
- Do not expose confidential campaign data.
- Hide absent optional sections.
- Do not render empty social links or broken assets.
- Replace placeholder content only after approval.

## Animation Rules

- Animation must support, not obstruct, content.
- Use opacity and transform primarily.
- Clean up GSAP timelines and ScrollTrigger instances.
- Respect `prefers-reduced-motion`.
- Avoid scroll hijacking and excessive continuous loops.
- Do not animate essential text in a way that delays its availability.

## Accessibility Rules

- Maintain semantic structure and heading order.
- Include skip navigation.
- Preserve visible focus indicators.
- Use accessible labels for icon-only controls.
- Ensure mobile menu state and focus are managed.
- Use text alternatives for images and charts.
- Keep content available without animation.
- Verify keyboard operation manually.

## Performance Rules

- Optimize and lazy-load images.
- Use WebP or AVIF where appropriate.
- Preserve image dimensions to prevent layout shift.
- Optimize font loading.
- Avoid unnecessary dependencies and animation loops.
- Keep route bundles and UI assets reasonably small.
- Document test results truthfully.

## Testing Requirements

Test the smallest relevant set for each change:

- Build and lint checks configured for the active phase.
- Relevant interaction tests.
- Responsive checks at documented widths.
- Keyboard and accessibility checks.
- Lighthouse checks during the performance phase.
- Direct navigation and browser history checks for routes.

Do not claim tests passed unless they were actually run.

## Git Conventions

- Use short, descriptive commit messages.
- Do not commit dependencies, build output, local environment files, coverage, or editor artifacts.
- Preserve unrelated user work.
- Do not amend or rewrite commits unless explicitly requested.
- Use no generated code or secrets in commits.

## Phase Completion Rules

1. Read all project documentation before coding.
2. Work on only one phase at a time.
3. Complete implementation, checks, and documentation for that phase.
4. Update `docs/tasks.md` with actual status and test results.
5. Record known issues and pending decisions honestly.
6. Stop after the requested phase.
7. Do not start the next phase without approval.
