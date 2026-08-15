import { CheckIcon } from "../shared/icons";
import { MediaPlaceholder } from "../shared/MediaPlaceholder";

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
          <MediaPlaceholder
            description="AI influencer Instagram account"
            className="h-full w-full"
          />
        </div>

        <div className="relative aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <MediaPlaceholder
            description="AI creator Instagram account"
            className="h-full w-full"
          />
        </div>

        <div className="aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <MediaPlaceholder
            description="AI-generated creator short-form video"
            className="h-full w-full"
          />
        </div>

        <div className="aspect-[3/5] overflow-hidden rounded-[12px] bg-[var(--pe-surface)]">
          <MediaPlaceholder
            description="AI-generated influencer short-form video"
            className="h-full w-full"
          />
        </div>
      </div>

      <p className="mx-auto mt-5 max-w-[760px] text-center text-[0.85rem] leading-[1.45] font-medium text-[var(--pe-muted)]">
        (Generated with the workflows inside the toolkit)
      </p>
    </section>
  );
}
