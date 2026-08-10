import type { TenSorComparisonItem } from "@/types/ten-sor-labs";

import { CheckIcon } from "../shared/icons";
import { ComparisonSlider } from "./ComparisonSlider";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const workflowComparisons = [
  {
    label: "Skin enhance example",
    before: {
      src: `${assetRoot}/images/skin-before.webp`,
      alt: "Portrait before skin enhancement",
      kind: "image",
    },
    after: {
      src: `${assetRoot}/images/skin-after.webp`,
      alt: "Portrait after skin enhancement",
      kind: "image",
    },
    initialPosition: 15,
  },
  {
    label: "Faceswap example",
    before: {
      src: `${assetRoot}/images/faceswap-before.webp`,
      alt: "Portrait before face swapping",
      kind: "image",
    },
    after: {
      src: `${assetRoot}/images/faceswap-after.webp`,
      alt: "Portrait after face swapping",
      kind: "image",
    },
    initialPosition: 15,
  },
] satisfies TenSorComparisonItem[];

const motionComparison = {
  label: "Motion control example",
  before: {
    src: `${assetRoot}/videos/motion-before.mp4`,
    alt: "Video before applying motion control",
    kind: "video",
  },
  after: {
    src: `${assetRoot}/videos/motion-after.mp4`,
    alt: "Video after applying motion control",
    kind: "video",
  },
  initialPosition: 15,
} satisfies TenSorComparisonItem;

const workflows = [
  "Image generator",
  "Video generation",
  "Skin enhancer",
  "Face swapper",
  "Motion control",
  "Inpainting/editor",
  "Dataset generator for LoRA",
];

export function WorkflowShowcase() {
  return (
    <section className="px-5 py-[var(--pe-section-y)]">
      <div className="mx-auto max-w-[760px]">
        <h2 className="mb-5 text-[clamp(1.55rem,5.5vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--pe-ink)]">
          7 Plug-and-play workflows
        </h2>

        <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
          {workflowComparisons.map((comparison) => (
            <ComparisonSlider
              key={comparison.label}
              item={comparison}
              className="aspect-[3/4]"
            />
          ))}
        </div>

        <ul className="mt-5 grid gap-2.5 text-[0.95rem] leading-[1.45] text-[var(--pe-ink)]">
          {workflows.map((workflow) => (
            <li key={workflow} className="flex items-start gap-2.5">
              <CheckIcon className="mt-0.5 size-[18px] shrink-0 text-[var(--pe-accent)]" />
              <span>{workflow}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[0.9rem] font-semibold leading-[1.45] text-[var(--pe-accent)]">
          + Free new updates and workflows forever
        </p>

        <ComparisonSlider
          item={motionComparison}
          className="mx-auto mt-10 aspect-[2/3] w-full min-[750px]:w-3/5"
        />
      </div>
    </section>
  );
}
