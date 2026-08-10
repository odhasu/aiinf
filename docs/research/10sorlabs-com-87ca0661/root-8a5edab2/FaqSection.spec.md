# FaqSection

- Output: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/FaqSection.tsx`
- Export: named `FaqSection`; client component.
- Reference: FAQ closed/open desktop and mobile screenshots.

## Layout and content

- Section max-width 760px, centered, padding var section-y 20px. Heading `Frequently asked questions`, 32px/600, margin-bottom 20px.
- Eight white cards, grid gap 10, radius 20, border, subtle shadow. Question button full width, padding 18px 20px, flex between, left aligned, around 0.95rem/600.
- Items:
  1. What if I get stuck? — You'll get access to direct support whenever you need help.
  2. Can I generate unrestricted content with this? — Yes. It's your own system. Nobody but you decides what you create with it.
  3. Do I need a powerful computer? — No. With cloud GPUs, the entire system can run from virtually any computer.
  4. How much does cloud GPU usage cost? — Usually just a few dollars for an entire generation session, depending on what you're creating.
  5. Are there any subscriptions? — No. Pay once and keep access forever.
  6. Do I need coding experience? — No. Everything is explained step-by-step and designed for beginners.
  7. Does this work on Mac? — Yes. Since you can use cloud GPUs, your operating system doesn't matter.
  8. Do I need to use paid AI tools? — It is optional. The core system is built around running free models yourself.
- Each item toggles independently. Answer wrapper animates `grid-template-rows: 0fr` to `1fr` over 220ms; answer padding 0 20px 18px, muted 0.92rem/1.5.
- Shared `PlusIcon` 20px rotates 45deg over 200ms when open. Set `aria-expanded` and `aria-controls`.
