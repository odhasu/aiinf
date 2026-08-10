const ASSET_ROOT = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const learningPoints = [
  "Create realistic AI faces and avatars",
  "Build consistent characters with local workflows",
  "Use ComfyUI without random tutorial-hopping",
  "Train LoRA characters for repeatable results",
  "Enhance skin-textures and overall quality",
  "Use the prompts, settings, and SOPs behind the system",
] as const;

export function ProductHero() {
  return (
    <section className="px-5 py-12 min-[750px]:pt-8 min-[750px]:pb-24">
      <div className="mx-auto max-w-[760px]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-[#16191C] min-[750px]:aspect-[5/4]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="AI-generated influencer preview"
            className="h-full w-full object-cover"
          >
            <source src={`${ASSET_ROOT}/videos/hero.webm`} type="video/webm" />
            Your browser does not support the video tag.
          </video>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/75 via-black/25 to-transparent"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-4 py-2 text-[12px] leading-none font-semibold tracking-[0.08em] text-white uppercase">
            100% AI-generated
          </span>
        </div>

        <div className="pt-6">
          <h1 className="text-[clamp(1.55rem,5vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em] text-[#1B1D1A]">
            So you wanna build (and monetize) AI influencers?
          </h1>
          <p className="mt-3 mb-6 text-[15.52px] leading-[1.6] text-[#5E635C]">
            Start with the plug-and-play workflows, tutorials and prompts for creating
            consistent AI characters and ready-to-post content.
          </p>

          <p className="mb-3 text-[14.72px] leading-[1.6] font-semibold text-[#1B1D1A]">
            You will learn how to:
          </p>
          <ul className="mb-7 grid gap-2" aria-label="What you will learn">
            {learningPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-[15.2px] leading-[1.4] text-[#1B1D1A]"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-[#4F63E8]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              data-purchase-trigger
              className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#14161A] px-6 text-center text-[15.68px] leading-none font-semibold text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-black"
            >
              Get instant access · €37,00 EUR
            </button>
            <p className="mt-[13.44px] text-center text-[13.44px] leading-[1.5] text-[#1B1D1A]">
              Instant access · One-time payment · No subscription · Support included
            </p>
          </div>

          <p className="mt-5 border-t border-[#E6E7E0] pt-5 text-[14.72px] leading-[1.6] text-[#5E635C]">
            Same price as your monthly AI subscriptions, but yours forever.
          </p>
          <p className="mt-3 inline-flex max-w-full rounded-[12px] border border-[#BCC2E2] bg-[#EDF0FD] px-3.5 py-1.5 text-[12px] leading-[1.6] font-medium text-[#4657CC]">
            Built from 2 years of testing ComfyUI workflows, launching AI creator accounts,
            fixing failed generations, and turning the process into a repeatable system.
          </p>
        </div>
      </div>
    </section>
  );
}
