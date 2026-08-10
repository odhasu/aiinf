# Behavior Inventory

## Header and cart

- Header uses `position: sticky; top: 0; z-index: 100` and keeps the same light surface while scrolling.
- Cart button opens a right-side drawer (about 450px at desktop) over a dimmed/blurred backdrop.
- Empty drawer: “Your cart is empty” and “Continue shopping.” After either purchase CTA is pressed, the cart stores one toolkit line at €37 and the drawer displays checkout copy “Unlock The Full System · €37,00”.
- Drawer closes via close button, backdrop click, or Escape. Body scrolling is locked while open.

## Purchase CTAs and links

- Both purchase buttons add the same single product and do not navigate.
- Primary buttons darken to black and translate upward 1px on hover.
- Demo, offer, Discord, contact and footer links remain real anchors; external destinations open normally.

## Media fan

- Eleven cards form a perspective fan; images and muted looping videos share the same card treatment.
- Pointer/touch horizontal drag rotates the active card index with spring-like easing. It does not auto-advance.
- `touch-action: pan-y`, grab cursor, and grabbing state preserve vertical page scroll.

## Comparisons

- Three before/after controls support pointer and touch drag anywhere across the media.
- A clipped “before” layer follows the current percentage; the vertical handle and grip follow it exactly.
- Initial split is 15%. Motion-control layers are synchronized, autoplaying, muted and looping.

## FAQ

- Every row toggles independently; several rows may be open simultaneously.
- Answer reveal animates grid rows from `0fr` to `1fr` in roughly 220ms.
- Plus icon rotates 45 degrees in roughly 200ms when open.

## Media and accessibility

- Hero, carousel, comparison, tutorial and use-case videos autoplay only muted, loop, and use `playsInline`.
- Controls are keyboard reachable; cart/FAQ buttons expose state through ARIA.
- Reduced-motion mode suppresses nonessential transitions.
