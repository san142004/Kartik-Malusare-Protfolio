# SEO and Indexing

## Current Status

The portfolio contains demo and unverified content. It uses `noindex, nofollow, noarchive` metadata and `robots.txt` disallow rules until real content is approved.

## Metadata

The React SEO component manages:

- Document title.
- Meta description.
- Robots directive.
- Open Graph title, description, locale, and type.
- Twitter card selection.
- Optional canonical URL.

Canonical URLs remain disabled until a production domain is approved.

## SPA Limitation

Vite builds a client-rendered SPA. Route metadata changes after React executes and may not be visible to every crawler or social preview service. Static prerendering is the recommended future option if route-specific metadata and social previews are required.

Prerendering would require explicit approval and should be documented as a later implementation option; server-side rendering is not introduced.

## Structured Data

Person structured data is prepared but disabled until approved client name and production URL exist. JSON-LD is serialized with `JSON.stringify`.

## Sitemap

No fictional sitemap is published. Generate a sitemap only after the production domain and approved public routes are known.

## Phase 7R Regression

The production-preview regression checks confirm route-specific titles and descriptions, one Open Graph title and description per case study, no canonical URL without an approved domain, and `noindex, nofollow, noarchive` metadata across demo and not-found pages. The `robots.txt` disallow rule remains in place. Lighthouse SEO scores of 66 reflect the intentional indexing restrictions; they are not evidence that the demo should be indexed. No Phase 8 content integration or Phase 9 deployment settings were changed.
