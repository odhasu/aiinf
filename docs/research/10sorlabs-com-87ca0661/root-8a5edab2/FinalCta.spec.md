# FinalCta

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/FinalCta.tsx`
- Export: named `FinalCta`; server component; purchase button uses `data-purchase-trigger`.
- Reference: final CTA desktop and mobile top/bottom screenshots.

## Desktop

- Section max-width 1100px, centered, padding var section-y 20px. Heading `Everything you could ever need`, 32px/600.
- At >=768px use two columns, gap 64px. Left package `toolkit-package.webp`, width 518px, 4/5, radius 20, object-cover, sticky top 80px. Right contains lists and conversion controls.
- `What you get:` list: 7 plug-and-play ComfyUI workflows; 13 step-by-step tutorials; 2 social growth playbooks (TikTok + Instagram); Prompt libraries and helpful tools; Lifetime updates — free forever.
- Divider, then `You will learn:` with the six hero outcomes.
- Offer pill: `LIMITED OFFER: 50 free Img2Prompt generations included`, href `https://10sorlabs.com/pages/img2prompt`.
- Dark full-width `Get instant access · €37,00 EUR` button with `data-purchase-trigger`; disclaimer `Instant access · One-time payment · No subscriptions · Support included`.
- Demo line `Curious what's inside? Browse the demo panel →`, link href `https://10sorlabs.com/pages/demo`.
- Payment icon wrap using all 14 local SVGs at natural small card sizes. Discord button `Join our Discord`, href `https://discord.gg/10sorlabs`.

## Mobile

- Order: heading, package image, offer, CTA, disclaimer, demo, payment icons, Discord, What you get, divider, You will learn.
- At desktop keep the lists before offer in the right column. Achieve order with duplicated/reordered layout only if CSS ordering cannot match exactly; keep visible content single per breakpoint.
- Check rows use shared `CheckIcon`, 18px accent; conversion controls use tight centered muted text.
