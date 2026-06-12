# BEHAVIORS

- Smooth scrolling is active globally on the origin (`html.lenis`).
- Header is fixed and changes state on scroll.
- Burger menu opens an animated overlay navigation.
- Hero and image blocks use parallax-related classes (`js-parallax`).
- Multiple sections animate into view with stagger / line-splitting hooks such as:
  - `js-anim-splitLines`
  - `js-inview-image`
  - `js-inview-y`
  - `js-staggerKids`
  - `js-kid-y`
  - `js-kid-rtl`
  - `js-kid-scalex`
- Homepage contains at least two Swiper carousels:
  - Featured projects
  - Stories
- Project and listing pages include hover overlays and slider/drag affordances.
- Contact-related pages load form-specific scripts and map-related scripts.
- Cookie consent is injected via CookieYes and appears before primary interaction.

Clone decision:

- Preserve original front-end behavior by serving the mirrored theme JS/CSS intact rather than reconstructing interactions in React components.
