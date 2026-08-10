# MediaCarousel

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/MediaCarousel.tsx`
- Export: named `MediaCarousel`; client component.
- Reference: `original-desktop-media-carousel.png`, `original-mobile-media-carousel.png`.

## Content and layout

- Section full width, overflow hidden, about 783px desktop/503px mobile. Heading `20 seconds. Local generation. No limits.` centered, max 760px, 32px/600.
- Scene height 700px desktop and 420px mobile; perspective enabled.
- Eleven local cards: videos `carousel-main.webm`, `carousel-2.webm`…`carousel-5.webm`, and six `carousel-selfie-*.webp` images.
- Cards are absolute at 50%/50%, 440×550 desktop and 275×344 mobile, 12px radius, white border/shadow, object-cover. Center active card is scale 1.1; nearby cards translate ±230px desktop / ±145px mobile, rotate Y and Z into a symmetric fan; distant cards fade and layer behind.

## Interaction

- Pointer/touch horizontal drag updates the active integer card index with wrapped ordering; threshold about 70px.
- While dragging, include the fractional delta in card transforms. On release snap with 350ms cubic/spring-like transition.
- No timer or auto-advance. Set `touch-action: pan-y`, grab/grabbing cursors, prevent image dragging.
- Videos autoplay muted loop playsInline; pause not required. Use accessible region label and hide offscreen decorative cards from assistive tech.
