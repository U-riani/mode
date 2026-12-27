# Urban — Street Signature — 3.3.0 (approved)

Reference: urban-street-signature-3.3.0.html. Approved by user; preserve both design and motion. Standalone HTML contains the approved preview code with a document wrapper.

- Charcoal #161616, lime #ddf568, off-white #f3f3ed, gray tracks #55554d.
- NO RULES graffiti, spray dots, angled marker strokes, barcode, no buildings or numbered menu buttons.
- 44px uppercase italic bold main buttons; 67px contextual buttons with clipped-corner decoration. 33px connector field.
- Fixed track network: three top verticals, shared horizontal spine, five lower verticals. Actual button centers measured with ResizeObserver. Active lime stroke must be exactly on permanent gray tracks; no diagonal shortcuts or independently morphing curves.
- Old route retracts to the longest shared prefix, then grows along the new route. A small traveler follows the visible stroke tip. Smoothstep timing, 360–750ms (2300ms slow), reduced motion instant. Preserve the path-prefix algorithm.
- Top selection fill wipes in 300ms; contextual buttons fade 210ms with 22ms stagger. More actions and mode-specific selection history in preview.
- Header and sample content are illustrative. Runtime React integration should preserve existing app behavior, accessibility, responsiveness and effects preferences. Rapid re-selection currently settles the previous target before beginning a new transition; browser testing and integration are pending.
- This is an archive, not an app code change.
