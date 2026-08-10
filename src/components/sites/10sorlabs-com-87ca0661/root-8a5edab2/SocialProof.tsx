import Image from "next/image";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2/images";

const testimonials = [
  {
    src: `${assetRoot}/testimonial-discord.webp`,
    alt: "User sharing toolkit earnings in Discord",
    width: 687,
    height: 519,
  },
  {
    src: `${assetRoot}/testimonial-marketing.webp`,
    alt: "User sharing viral content results",
    width: 800,
    height: 1288,
  },
  {
    src: `${assetRoot}/testimonial-instagram.webp`,
    alt: "User sharing earnings and a thank-you message",
    width: 800,
    height: 1218,
  },
  {
    src: `${assetRoot}/testimonial-review.webp`,
    alt: "User sharing social media growth results",
    width: 800,
    height: 1045,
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
            <div key={testimonial.src} className="mb-3.5 break-inside-avoid">
              <Image
                src={testimonial.src}
                alt={testimonial.alt}
                width={testimonial.width}
                height={testimonial.height}
                sizes="(min-width: 800px) 373px, (min-width: 640px) calc(50vw - 27px), calc(100vw - 40px)"
                className="h-auto w-full rounded-[20px] border border-[var(--pe-border)] shadow-[var(--pe-shadow-md)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
