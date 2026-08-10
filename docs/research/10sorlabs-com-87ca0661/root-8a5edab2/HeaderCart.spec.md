# HeaderCart

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/HeaderCart.tsx`
- Export: named `HeaderCart`; client component; accepts `hasProduct: boolean` and `onClearProduct?: () => void`.
- Reference: `original-desktop-1440-hero.png`, `original-desktop-cart-open.png`, `original-mobile-hero.png`.

## Structure and style

- Sticky top-level header, top 0, z-index 100, 67px tall, background `#F6F7FB`, bottom border `#E6E7E0`.
- Inner max-width 1100px, height 100%, centered, horizontal padding 20px, flex with brand left and cart right.
- Brand anchor `/`: local `images/logo.png` at 30×30 plus “10sorlabs” in 16px/600 ink.
- Cart is a compact white rounded-pill button with 1px border, subtle shadow, icon from shared `CartIcon`, `aria-label="Open cart"`.

## Drawer behavior

- Clicking cart opens fixed full-screen overlay. Backdrop `rgba(20,22,26,.44)` plus slight blur.
- Panel is right aligned, width min(450px, 100vw), full height, white, padding 24px, shadow. Animate from right over 220ms.
- Top: `Cart` at 24px/600 and close icon button. Close on close button, backdrop, or Escape; lock body scroll.
- Empty: vertically relaxed center with “Your cart is empty” and a bordered “Continue shopping” button that closes.
- Product state: small toolkit thumbnail, `10sorlabs AI Toolkit`, `€37,00`, quantity `1`, and full-width dark button `Unlock The Full System · €37,00`.
- Use semantic `dialog`, `aria-modal`, visible focus states. Do not implement checkout/network requests.
