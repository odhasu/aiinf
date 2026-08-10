# Design Tokens

## Palette

- Page background: `#F6F7FB`
- Surface: `#FFFFFF`
- Primary ink: `#1B1D1A`
- Muted ink: `#5E635C`
- Accent: `#4F63E8`
- Border: `#E6E7E0`
- Primary CTA: `#14161A`; hover `#000000`
- Code/dark surface: `#16191C`

## Typography

- Body: system sans stack matching the source (`ui-sans-serif`, Apple/Segoe/Roboto/Helvetica/Arial), 18px/1.6 at base.
- Headings: same sans stack, weight 600, tight tracking around `-0.015em`.
- Body copy in compact sections: 0.95rem/1.45–1.5.
- Technical/contact copy: system monospace stack.

## Geometry

- Global horizontal padding: 20px.
- Main wide maximum: 1100px; narrative maximum: 760px.
- Major vertical rhythm: `clamp(48px, 7vw, 96px)`.
- Cards: 20px radius; media and compact cards: 12px; pills: 999px.
- Borders: 1px solid `#E6E7E0`; restrained low-opacity shadows only.

## Responsive behavior

- Mobile first. Major desktop split layouts switch at 768px.
- Comparison pair becomes one column below 480px.
- Testimonial masonry becomes one column below 640px.
- Media remains edge-to-edge inside each section while copy stays centered and narrow.
