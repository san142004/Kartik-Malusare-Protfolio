# Product Requirements Document

## Project Overview

Marketing Portfolio is a premium personal portfolio for a Digital Marketing and Performance Marketing professional specializing in Meta Ads and Google Ads.

The project is a normal, minimal, modern, professional, and elegant portfolio. It is not an agency website, lead-generation website, service-selling landing page, booking platform, or CRM.

The initial implementation will use clearly identified dummy content. Real client-approved content will be integrated only in Phase 8.

## Project Objectives

- Present the client's professional identity and specialization.
- Showcase skills, experience, projects, case studies, certifications, education, resume access, and approved social links.
- Support professional networking and career growth.
- Provide direct, keyboard-accessible navigation to portfolio sections and project case studies.
- Establish a responsive, accessible, fast, and maintainable foundation.

## Target Audience

- Recruiters and hiring managers.
- Potential employers and professional collaborators.
- Marketing professionals evaluating the candidate's experience.
- Professional network contacts.

## Scope

The portfolio will include:

1. Sticky navbar.
2. Hero section.
3. About Me.
4. Core Expertise.
5. Tools and Platforms.
6. Professional Experience.
7. Featured Projects and Case Studies.
8. Certifications and Achievements.
9. Education.
10. Contact and Social Links.
11. Footer.
12. Project detail pages.
13. A custom 404 page.

## Functional Requirements

### Main Portfolio Page

- Display the profile name, designation, biography, profile image, resume link, and professional social links.
- Use active section indicators and section anchor navigation.
- Provide responsive desktop and mobile navigation.
- Present only confirmed expertise and tools in production.
- Display experience in a vertical timeline.
- Offer optional project category filtering.
- Display project cards that navigate to individual case study pages.
- List approved certifications and education.
- Display professional email, approved social links, and optional city/country.
- Provide a back-to-top control in the footer.

### Case Study Pages

Each case study must support:

- Project title and overview.
- Industry.
- Campaign objective.
- Individual role.
- Platforms used.
- Strategy and execution.
- Verified results and approved metrics.
- Approved campaign screenshots.
- Key learnings.
- Back-to-portfolio navigation.

No unverified metrics or fabricated campaign results may be shown.

### Routing

- `/` renders the main portfolio.
- `/projects/:slug` renders an individual project.
- `*` renders the custom 404 page.
- Invalid slugs must be handled safely.
- Browser back and forward navigation must work.
- Section anchors must work.
- Vercel SPA routing must be configured during deployment.
- Navigation must be keyboard accessible.

## Non-Functional Requirements

- Mobile-first responsive implementation from 320px to 1920px.
- WCAG 2.2 AA target.
- Semantic HTML and logical heading hierarchy.
- Visible focus indicators and accessible icon labels.
- Respect for `prefers-reduced-motion`.
- Optimized images and font loading.
- Lazy loading for below-the-fold media.
- Lighthouse targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.
- No horizontal overflow at supported viewport widths.
- Subtle GSAP animations with cleanup.
- Client-rendered SPA metadata limitations to be documented.

## Content Strategy

All content must remain separate from UI components in centralized JavaScript data files. Dummy content must be visibly placeholder-oriented and clearly marked by data fields or copy where appropriate.

Unavailable information must be omitted or hidden gracefully. Broken social links must not render. Real content may be introduced only after client review and approval.

## Out-of-Scope Features

- Backend and database.
- Authentication, login, signup, or admin dashboard.
- Contact forms, sales funnels, WhatsApp popups, or booking forms.
- Payment or CRM integration.
- Advertising tracking pixels.
- E-commerce features.
- Service-selling content or agency positioning.

## Acceptance Criteria

- Every required section is represented in the project plan.
- Dummy content is not presented as verified client information.
- Routes and invalid project handling are specified.
- No out-of-scope feature is required or implemented.
- The design, data, implementation, and testing rules are consistent across documentation.
- Pending client decisions are recorded before production content integration.
