import { CheckIcon } from "../shared/icons";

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
    <section className="px-5 pt-8 pb-16">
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
          <span className="absolute bottom-4 left-4 rounded-full bg-[#14161A]/90 px-4 py-2 text-[11px] leading-none font-semibold tracking-[0.08em] text-white uppercase shadow-sm">
            10sorlabs AI Toolkit
          </span>
        </div>

        <div className="pt-6">
          <h1 className="text-[clamp(1.85rem,5vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em] text-[#1B1D1A]">
            So you wanna build (and monetize) AI influencers?
          </h1>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#5E635C]">
            A complete, beginner-friendly system for creating realistic AI influencers with
            local tools — without subscriptions, generation limits, or scattered tutorials.
          </p>

          <p className="mt-7 text-[15px] leading-6 font-semibold text-[#1B1D1A]">
            You will learn how to:
          </p>
          <ul className="mt-3 grid gap-2.5" aria-label="What you will learn">
            {learningPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-[#1B1D1A]"
              >
                <CheckIcon className="mt-[2px] size-[17px] shrink-0 text-[#4F63E8]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            data-purchase-trigger
            className="mt-7 flex h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-[#14161A] px-6 text-center text-[16px] font-semibold text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-black"
          >
            Get instant access · €37,00 EUR
          </button>
          <p className="mt-3 text-center text-[12px] leading-5 text-[#5E635C]">
            Instant access · One-time payment · No subscription · Support included
          </p>

          <p className="mt-7 text-center text-[14px] leading-6 text-[#5E635C]">
            Same price as your monthly AI subscriptions, but yours forever.
          </p>
          <p className="mt-4 rounded-full border border-[#BFC5EE] bg-white/45 px-5 py-4 text-center text-[14px] leading-[1.5] font-medium text-[#1B1D1A]">
            Built from 2 years of testing ComfyUI workflows, launching AI creator accounts,
            fixing failed generations, and turning the process into a repeatable system.
          </p>
        </div>
      </div>
    </section>
  );
}
