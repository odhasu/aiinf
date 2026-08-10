import { CheckIcon } from "../shared/icons";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const tutorials = [
  "ComfyUI setup",
  "ComfyUI basics",
  "Local image generation",
  "Image editing",
  "Skin enhancing",
  "Rapid carousels with Nano Banana",
  "Local video generation",
  "Local motion control",
  "Paid video generation",
  "Dataset generation for training",
  "Consistent characters with LoRA",
];

const growthPlaybooks = [
  "TikTok account launch + scaling guide",
  "Instagram account launch + scaling guide",
];

const extras = [
  "+ Helpful tools (free)",
  "+ Prompt libraries (free)",
  "+ Lifetime updates (free)",
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5 text-[0.95rem] leading-[1.45] text-[var(--pe-ink)]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <CheckIcon className="mt-0.5 size-[18px] shrink-0 text-[var(--pe-accent)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TutorialGrowth() {
  return (
    <section className="px-5 pb-[calc(var(--pe-section-y)+30px)] min-[750px]:pb-[calc(var(--pe-section-y)-8px)]">
      <div className="mx-auto max-w-[760px]">
        <h2 className="text-[clamp(1.55rem,5.5vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--pe-ink)]">
          13 step-by-step tutorials
        </h2>
        <p className="mt-2 text-[0.95rem] leading-[1.5] text-[var(--pe-muted)]">
          2 years of research and experience compressed to 90 minutes of
          essential information
        </p>

        <video
          className="my-5 aspect-video w-full rounded-[12px] object-cover"
          src={`${assetRoot}/videos/tutorials.webm`}
          aria-label="Preview of the step-by-step tutorials"
          autoPlay
          muted
          loop
          playsInline
        />

        <CheckList items={tutorials} />

        <p className="mt-4 text-[0.9rem] font-semibold leading-[1.45] text-[var(--pe-accent)]">
          + Download links to the latest official model pages
        </p>

        <div className="mt-10">
          <h2 className="text-[clamp(1.55rem,5.5vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--pe-ink)]">
            2 growth playbooks
          </h2>

          <div className="mt-5">
            <CheckList items={growthPlaybooks} />
          </div>

          <img
            className="mx-auto my-5 aspect-[4/5] w-full rounded-[12px] object-cover min-[750px]:w-3/5"
            src={`${assetRoot}/images/growth-playbooks.png`}
            alt="Two social media growth playbooks included with the toolkit"
            draggable={false}
          />
        </div>

        <div className="mt-[60px] grid gap-2.5">
          {extras.map((extra) => (
            <p
              key={extra}
              className="rounded-full border border-[var(--pe-border)] bg-white px-5 py-4 text-[0.95rem] font-semibold leading-none text-[var(--pe-ink)]"
            >
              {extra}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
