# ComparisonSlider

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/ComparisonSlider.tsx`
- Export: named `ComparisonSlider`; client component; props `item: TenSorComparisonItem` and optional `className`.

## Rendering

- Outer relative media frame with `aspect-ratio` based on content, 12px radius, overflow hidden, ew-resize cursor, touch-action none, user-select none.
- Render `after` full frame, `before` absolute full frame with `clip-path: inset(0 calc(100% - position) 0 0)`.
- Images use plain `<img>` with width/height 100%, object-cover, non-draggable. Videos autoplay muted loop playsInline and must start together.
- Split initial position defaults 15%. Draw 2px white vertical line and centered 36px white circular handle with shared `ComparisonIcon`; subtle shadow.
- Label is top-left at 12px, white translucent pill, 12px/600 ink, above both layers.

## Interaction

- Pointer down/move sets percentage from frame bounds, clamped 0–100. Capture pointer until release/cancel.
- Keyboard handle supports ArrowLeft/ArrowRight in 2% increments and Home/End. Handle exposes slider role and current value.
- No external packages; keep strict TypeScript.
