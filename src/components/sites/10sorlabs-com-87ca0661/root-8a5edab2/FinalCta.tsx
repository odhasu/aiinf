import { CheckIcon, ExternalLinkIcon } from "../shared/icons";

const ASSET_ROOT = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const includedItems = [
  "7 plug-and-play ComfyUI workflows",
  "13 step-by-step tutorials",
  "2 social growth playbooks (TikTok + Instagram)",
  "Prompt libraries and helpful tools",
  "Lifetime updates — free forever",
] as const;

const learningItems = [
  "Create realistic AI faces and avatars",
  "Build consistent characters with local workflows",
  "Use ComfyUI without random tutorial-hopping",
  "Train LoRA characters for repeatable results",
  "Enhance skin-textures and overall quality",
  "Use the prompts, settings, and SOPs behind the system",
] as const;

const paymentMethods = [
  ["american-express", "American Express"],
  ["apple-pay", "Apple Pay"],
  ["bancontact", "Bancontact"],
  ["blik", "BLIK"],
  ["google-pay", "Google Pay"],
  ["ideal-wero", "iDEAL Wero"],
  ["klarna", "Klarna"],
  ["maestro", "Maestro"],
  ["mastercard", "Mastercard"],
  ["mobilepay", "MobilePay"],
  ["shop-pay", "Shop Pay"],
  ["union-pay", "UnionPay"],
  ["usdc", "USDC"],
  ["visa", "Visa"],
] as const;

function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3.5 grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15.2px] leading-[1.45] text-[#1B1D1A]">
          <CheckIcon className="mt-[2px] size-[17px] shrink-0 text-[#4F63E8]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FeatureGroups({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? "mt-9 border-t border-[#E6E7E0] pt-8" : ""}>
      <div>
        <h3 className="text-[16px] leading-6 font-semibold">What you get:</h3>
        <FeatureList items={includedItems} />
      </div>
      <div className="mt-8 border-t border-[#E6E7E0] pt-8">
        <h3 className="text-[16px] leading-6 font-semibold">You will learn:</h3>
        <FeatureList items={learningItems} />
      </div>
    </div>
  );
}

function ConversionControls() {
  return (
    <div className="mt-6 md:mt-8">
      <a
        href="https://10sorlabs.com/pages/img2prompt"
        className="flex items-center justify-center gap-2 rounded-full border border-[#BFC5EE] px-3.5 py-[9px] text-center text-[11.52px] leading-[1.6] font-semibold tracking-[0.1em] text-[#4F63E8] uppercase no-underline transition-opacity duration-150 hover:opacity-75"
      >
        <span>Limited offer: 50 free Img2Prompt generations included</span>
        <ExternalLinkIcon className="size-3.5 shrink-0" />
      </a>

      <button
        type="button"
        data-purchase-trigger
        className="mt-3 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#14161A] px-6 text-center text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-black"
      >
        Get instant access · €37,00 EUR
      </button>
      <p className="mt-3 text-center text-[12px] leading-5 font-medium text-[#1B1D1A]">
        Instant access · One-time payment · No subscriptions · Support included
      </p>

      <p className="mt-3 text-center text-[13px] leading-5 text-[#8A8F88]">
        Curious what&apos;s inside?{" "}
        <a
          href="https://10sorlabs.com/pages/demo"
          className="text-[#5E635C] underline underline-offset-2 transition-colors duration-150 hover:text-[#1B1D1A]"
        >
          Browse the demo panel →
        </a>
      </p>

      <div
        className="mx-auto mt-5 flex max-w-[440px] flex-wrap justify-center gap-2"
        aria-label="Accepted payment methods"
      >
        {paymentMethods.map(([fileName, label]) => (
          <img
            key={fileName}
            src={`${ASSET_ROOT}/images/payments/${fileName}.svg`}
            alt={label}
            width="54"
            height="28"
            loading="lazy"
            className="h-7 w-[54px] object-contain"
          />
        ))}
      </div>

      <a
        href="https://discord.gg/10sorlabs"
        className="mt-5 flex h-[44px] w-full items-center justify-center rounded-full bg-[#4F63E8] px-6 text-center text-[14px] font-semibold text-white no-underline transition-opacity duration-150 hover:opacity-85"
      >
        Join our Discord
      </a>
    </div>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 py-[var(--pe-section-y)]">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="text-[clamp(1.75rem,5vw,2rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-[#1B1D1A]">
          Everything you could ever need
        </h2>

        <div className="mt-6 grid gap-0 md:mt-11 md:grid-cols-2 md:gap-16">
          <div className="md:sticky md:top-20 md:self-start">
            <img
              src={`${ASSET_ROOT}/images/toolkit-package.webp`}
              alt="The 10sorlabs toolkit workflows, tutorials, growth playbooks, and resources"
              width="518"
              height="648"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[20px] object-cover"
            />
          </div>

          <div>
            <div className="hidden md:block">
              <FeatureGroups />
            </div>
            <ConversionControls />
            <div className="md:hidden">
              <FeatureGroups mobile />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
