# ProductHero

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/ProductHero.tsx`
- Export: named `ProductHero`; server component; accepts `onPurchase` is not possible across server boundary, so render a purchase button marked `data-purchase-trigger` for page-level event delegation.
- Reference: desktop/mobile hero screenshots.

## Layout

- Section max-width 760px, centered, padding 32px 20px 64px.
- Video card width 100%, aspect 5/4 on >=750px and 3/4 below; 20px radius; overflow hidden. Use local `videos/hero.webm`, autoplay/muted/loop/playsInline, object-cover. Dark bottom gradient and small bottom-left label `10sorlabs AI Toolkit`.
- Copy beneath media with compact vertical rhythm. H1 32px/1.2/600 on desktop and clamp down on mobile, tracking -0.015em: `So you wanna build (and monetize) AI influencers?`
- Description: `A complete, beginner-friendly system for creating realistic AI influencers with local tools — without subscriptions, generation limits, or scattered tutorials.`
- Intro `You will learn how to:` then six check rows using shared `CheckIcon`:
  1. Create realistic AI faces and avatars
  2. Build consistent characters with local workflows
  3. Use ComfyUI without random tutorial-hopping
  4. Train LoRA characters for repeatable results
  5. Enhance skin-textures and overall quality
  6. Use the prompts, settings, and SOPs behind the system
- Dark full-width CTA `Get instant access · €37,00 EUR`, 52px tall, 999px radius, hover black/up 1px, `data-purchase-trigger`.
- Centered disclaimer: `Instant access · One-time payment · No subscription · Support included`.
- Centered muted line: `Same price as your monthly AI subscriptions, but yours forever.`
- Final outlined pill: `Built from 2 years of testing ComfyUI workflows, launching AI creator accounts, fixing failed generations, and turning the process into a repeatable system.`
