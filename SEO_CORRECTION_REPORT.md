# SEO Correction Report — PixelGrafik

Date: 2026-12-08
Repository: `C:\Users\PC\pixelgrafik-deploy\gh-repo\`
Canonical domain: `https://pixelgrafik.ai.studio/`

## 1. Files modified

| File | Change type |
|---|---|
| `index.html` | Breadcrumb URL normalization; WebSite JSON-LD added |
| `about.html` | Social preview image, experience wording, Person/Organization entity references |
| `blog-post-01.html` – `blog-post-06.html` | Open Graph URLs/images, Twitter images, BlogPosting URL/image, Home breadcrumb URL, contextual internal links |
| `logo-design.html`, `brand-identity-design.html`, `social-media-design.html`, `advertising-marketing-design.html`, `website-banner-design.html`, `print-design.html` | Unique deliverables copy, Service JSON-LD, Home breadcrumb URL |
| `case-study-banyan-interiors.html`, `case-study-alpha-omega-peptide.html`, `case-study-boardwalk-realty.html` | Expanded case-study content, contextual service links, Home breadcrumb URL |
| `blog.html`, `work.html`, `testimonials.html`, `faqs.html`, `404.html`, `copyright-disclaimer.html`, `privacy-policy.html` | Home breadcrumb URL normalization (and 404 metadata in earlier pass) |
| `robots.txt` | Removed the GitHub Pages sitemap declaration |

No HTML file, image file, CSS file or JavaScript file was renamed. No visual redesign was performed.

## 2. Corrections completed in each file

### Blog posts 01–06
- `og:url` now matches each page's canonical URL on the canonical domain. Previously posts 02–06 all pointed to `blog-post-01.html`.
- `og:image`, `twitter:image` and BlogPosting `image` now use each article's own image:
  - 01 `branding-that-lasts.webp`
  - 02 `logo-redesign-when-to-refresh.webp`
  - 03 `print-details-that-matter.webp`
  - 04 `choosing-a-typeface.webp`
  - 05 `brief-to-final-file.webp`
  - 06 `social-assets-on-brand.webp`
- BlogPosting `mainEntityOfPage`/`url` now matches the individual article URL.
- Home breadcrumb URLs normalized from `.../index.html` to `.../`.
- One natural contextual internal link added per article to a relevant service, case study or About page.

### Six service pages
- The repeated sentence “Prepared around your brand, audience and the channels where the work will appear.” was replaced with four unique, service-specific supporting statements on each page.
- Every page received valid `Service` JSON-LD with page-specific name and description, `provider` referencing `https://pixelgrafik.ai.studio/#organization`, and a URL matching the page canonical.
- Existing `FAQPage` and `BreadcrumbList` blocks were preserved.

### `about.html`
- `og:image` and `twitter:image` changed from the logo-redesign article image to the existing `og-image.webp`.
- Person schema image remains `og-image.webp`.
- Person `worksFor` now references the shared Organization `@id` instead of duplicating an inline Organization object.
- The Organization entity now has `@id` `https://pixelgrafik.ai.studio/#organization` and its `founder` references the Person `@id`.
- Conflicting “25 years” / “Over 25 years” claims were replaced with “Designing independently since 2002.” Meta descriptions, the fact block and body copy are now consistent.

### `index.html`
- Home breadcrumb URL normalized to the canonical root `https://pixelgrafik.ai.studio/`.
- Added `WebSite` JSON-LD with `@id` `https://pixelgrafik.ai.studio/#website`, referencing the existing Person and Organization entity IDs. No duplicate Person or Organization entity was created.

### All pages
- Every occurrence of `https://pixelgrafik.ai.studio/index.html` used as a Home breadcrumb was normalized to `https://pixelgrafik.ai.studio/` (30 occurrences across the repo).

### `robots.txt`
- Final declaration is a single line:
  `Sitemap: https://pixelgrafik.ai.studio/sitemap.xml`
- The GitHub Pages sitemap declaration was removed because GitHub Pages is not intended as a separately indexed public website.

## 3. Structured-data additions or corrections

- `WebSite` added to the homepage; links to shared Person/Organization IDs.
- `Organization` given a stable `@id`; `founder` references the Person `@id`.
- Person `worksFor` converted to an `@id` reference (no duplicate entity).
- Six `Service` blocks added, one per service page, all pointing to the same Organization `@id`.
- Six `BlogPosting` blocks corrected with article-specific URLs and images.
- All `BreadcrumbList` Home items use the canonical root URL.
- `FAQPage`, `Article` and `BlogPosting` blocks from earlier work were preserved.

## 4. Content improvements

- Three case studies expanded from roughly 390–420 words to a ten-part structure: project overview, business background, project brief, design challenge, creative strategy, visual direction/design decisions, deliverables, final outcome, related services and a project enquiry CTA. Wording is based only on the existing project material; no client metrics, testimonials or unsupported outcomes were added.
- Contextual internal links added to the six blog posts and from each case study to relevant service pages.
- Service-page supporting copy is now unique and relevant to each service.

## 5. Image and video optimization changes

- Reviewed `showreel.mp4` (37.14 MB), `hero-reel-hq.mp4` (8.73 MB), `CoastalChic.webp` (2.37 MB), `bombchica.webp` (1.35 MB), `Alpha-Omega-Peptide.webp` (1.14 MB) and `logo-3d.png` (0.95 MB).
- No source asset was replaced or renamed. Recompression was not applied because it could visibly degrade existing artwork; optimized WebP/AVIF derivatives would require owner approval for visual quality.
- All meaningful images have descriptive alt text; no broken image references found.
- Intrinsic `width`/`height` attributes are already present on content images (verified), preventing layout shift.
- Both homepage videos retain `preload="none"`; no autoplay behaviour was changed.

## 6. Issues that could not be fixed safely

- The deployed AI Studio copy (`https://pixelgrafik.ai.studio/`) has **not** been republished after these source changes. Live checks show it still serves the old `og:url` values (`blog-post-01.html`), old article images and no Service schema. This requires republishing the AI Studio app; the site owner previously said they would handle that side.
- `srcset`/`sizes` were not added because no correctly sized responsive variants exist and adding them without matching files would break image loading.
- Large video assets remain large by design; changing them risks quality/playback regressions.

## 7. Items requiring owner confirmation

- **“3,000+ Projects delivered”** on the About page has been retained but needs the owner's confirmation that it is an approved, supportable business claim.
- The “Designing independently since 2002” wording uses the start date already published on the site; confirm if a more precise experience statement is desired.
- Confirm whether the AI Studio app should be republished by the owner or by a future agent session.

## 8. Final validation results

### Source-code validation (repository files)
- 24 HTML files checked.
- 23 unique titles and 23 unique meta descriptions (404 intentionally excluded from canonical indexing).
- One canonical URL per page; all canonicals on `https://pixelgrafik.ai.studio/`.
- All JSON-LD blocks parse as valid JSON.
- No `https://pixelgrafik.ai.studio/index.html` breadcrumb URLs remain.
- No repeated generic service sentence remains.
- 25 internal local links checked; none broken.
- Sitemap: 23 URLs, all on the canonical domain, no duplicates, homepage is the root URL.
- `robots.txt`: one sitemap declaration.

### Live website validation — GitHub Pages deployment
- All 23 sitemap URLs return HTTP 200.
- Blog posts 01–06: correct `og:url`, `og:image`, `twitter:image`, BlogPosting URL and image; contextual links present.
- Six service pages: no repeated sentence; `Service` schema present with Organization `@id`.
- About: `og:image` is `og-image.webp`; no conflicting “25 years” wording.
- Home: `WebSite` schema present; Home breadcrumb uses the canonical root.
- Lighthouse on the deployed home page: **SEO 100, Accessibility 100, Best Practices 100**, no failures.

### Live website validation — canonical AI Studio host
- Tested and **not yet updated**: `https://pixelgrafik.ai.studio/` still serves the pre-correction metadata for blog posts and service pages. This is a deployment/republish issue, not a source-code issue.
