# PAGE_TOPOLOGY

Primary mirrored route groups discovered during crawl:

- `/`
- `/about-us/`
- `/services/`
- `/projects/`
- `/projects/page/2/`
- `/project/*`
- `/project-category/*`
- `/perspectives/`
- `/perspectives/page/2/`
- `/perspectives/page/3/`
- `/category/awards/`
- `/category/news/`
- `/category/publications/`
- `/category/interviews/`
- `/news/*`
- `/awards/*`
- `/interviews/*`
- `/contact/`
- `/privacy-policy/`
- `/terms-conditions/`
- `/cookie-policy/`

Site-wide structure observed:

- Fixed header with logo and burger navigation.
- Fullscreen overlay menu.
- Main content area with stacked editorial sections.
- Footer repeated across content pages with navigation, contact information, and social links.
- Reusable editorial patterns:
  - Full-bleed hero images
  - Multi-column text/image sections
  - Carousel sections
  - Project galleries
  - Article/story cards
  - Awards / recognition rows

Clone assembly strategy:

- Route all requests through a single optional catch-all handler.
- Resolve HTML and asset files directly from `mirrored-site/`.
- Keep origin page topology intact by serving the mirrored markup verbatim with local URL rewriting.
