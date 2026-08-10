import Image from "next/image";

import { CheckIcon } from "../shared/icons";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const useCases = [
  "Full AI influencers, monetizing through brand deals and fan platforms",
  "Fictional creators promoting products",
  "Content automation; producing and scheduling content at scale",
  "Commercial content for brands and marketing agencies",
] as const;

export function UseCases() {
  return (
    <section
      aria-labelledby="use-cases-title"
      className="mx-auto w-full max-w-[1100px] px-5 py-[var(--pe-section-y)]"
    >
      <div className="mx-auto max-w-[760px]">
        <h2
          id="use-cases-title"
          className="text-[clamp(1.55rem,5.5vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em]"
        >
          What people are building with this
        </h2>

        <ul className="mt-5 grid list-none gap-2.5 p-0">
          {useCases.map((useCase) => (
            <li
              key={useCase}
              className="flex gap-2.5 text-[0.95rem] leading-[1.45]"
            >
              <CheckIcon className="mt-[2px] size-[18px] shrink-0 text-[var(--pe-accent)]" />
              <span>{useCase}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-6 grid max-w-[760px] grid-cols-2 gap-2.5">
        <div className="relative aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <Image
            src={`${assetRoot}/images/use-case-account-2.webp`}
            alt="AI influencer Instagram account"
            fill
            sizes="(min-width: 800px) 375px, calc(50vw - 25px)"
            className="object-cover"
          />
        </div>

        <div className="relative aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <Image
            src={`${assetRoot}/images/use-case-account-3.webp`}
            alt="AI creator Instagram account"
            fill
            sizes="(min-width: 800px) 375px, calc(50vw - 25px)"
            className="object-cover"
          />
        </div>

        <div className="aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <video
            aria-label="AI-generated creator short-form video"
            autoPlay
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={`${assetRoot}/videos/use-case-1.webm`} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <video
            aria-label="AI-generated influencer short-form video"
            autoPlay
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={`${assetRoot}/videos/use-case-2.webm`} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <p className="mx-auto mt-5 max-w-[760px] text-center text-[0.85rem] leading-[1.45] font-medium text-[var(--pe-muted)]">
        (Generated with the workflows inside the toolkit)
      </p>
    </section>
  );
}
