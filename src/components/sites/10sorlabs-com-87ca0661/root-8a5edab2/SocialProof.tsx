import { MediaPlaceholder } from "../shared/MediaPlaceholder";

const testimonials = [
  {
    id: "discord",
    alt: "User sharing toolkit earnings in Discord",
    aspectClass: "aspect-[687/519]",
  },
  {
    id: "marketing",
    alt: "User sharing viral content results",
    aspectClass: "aspect-[800/1288]",
  },
  {
    id: "instagram",
    alt: "User sharing earnings and a thank-you message",
    aspectClass: "aspect-[800/1218]",
  },
  {
    id: "review",
    alt: "User sharing social media growth results",
    aspectClass: "aspect-[800/1045]",
  },
] as const;

export function SocialProof() {
  return (
    <section
      aria-labelledby="social-proof-title"
      className="mx-auto w-full max-w-[1100px] px-5 py-[var(--pe-section-y)]"
    >
      <div className="mx-auto max-w-[760px]">
        <h2
          id="social-proof-title"
          className="mb-7 text-[clamp(1.55rem,5.5vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em]"
        >
          Results from users
        </h2>

        <div className="columns-1 [column-gap:14px] min-[640px]:columns-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`mb-3.5 break-inside-avoid ${testimonial.aspectClass}`}
            >
              <MediaPlaceholder
                description={testimonial.alt}
                className="h-full w-full rounded-[20px] border border-[var(--pe-border)] shadow-[var(--pe-shadow-md)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
