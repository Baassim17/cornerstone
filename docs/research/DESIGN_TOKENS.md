# DESIGN_TOKENS

- Background theme color from metadata: `#EDEAE5`
- Primary typography source: `CFModGroteskRegular`
- Repeated visual patterns:
  - Uppercase editorial labels
  - Large display headings
  - Neutral graige / black / white palette
  - Thin underline and border separators
  - Large image-led sections with generous whitespace
- Authoritative token source for the clone:
  - `/wp-content/themes/xrysi_tomi/styles/css/main.css`
  - inline global styles embedded in mirrored HTML

Clone decision:

- Do not reinterpret tokens into a new Tailwind system for the first pass.
- Serve original CSS and inline styles as-is to preserve exact appearance.
