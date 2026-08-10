import Image from "next/image";
import Link from "next/link";

import type { TenSorFooterGroup } from "@/types/ten-sor-labs";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const footerGroups = [
  {
    label: "Company",
    links: [
      { label: "AI Influencer Toolkit", href: "/" },
      { label: "Prompt Engine", href: "/pages/img2prompt" },
      { label: "About", href: "/" },
      { label: "Contact", href: "/pages/contact" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy Policy", href: "/policies/privacy-policy" },
      { label: "Terms of Service", href: "/policies/terms-of-service" },
      { label: "Refund Policy", href: "/policies/refund-policy" },
    ],
  },
] satisfies TenSorFooterGroup[];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--pe-border)] bg-[#F6F7FB]">
      <div className="mx-auto max-w-[800px] px-5 pb-7 pt-[clamp(40px,6vw,72px)]">
        <div className="flex items-center gap-2">
          <Image
            src={`${assetRoot}/images/logo.png`}
            alt=""
            width={30}
            height={30}
            className="size-[30px] object-contain"
          />
          <p className="text-base font-semibold leading-none text-[var(--pe-ink)]">
            10sorlabs
          </p>
        </div>

        <p className="mt-4 max-w-[390px] text-[0.95rem] leading-[1.5] text-[var(--pe-muted)]">
          The local-first AI content toolkit. Generate, grow, and own your
          workflow.
        </p>

        <address className="mt-7 grid gap-0.5 font-mono text-[0.82rem] not-italic leading-[1.7] text-[var(--pe-muted)]">
          <a
            className="w-fit text-[var(--pe-accent)] transition-opacity hover:opacity-75"
            href="mailto:hello@10sorlabs.com"
          >
            hello@10sorlabs.com
          </a>
          <a
            className="w-fit text-[var(--pe-accent)] transition-opacity hover:opacity-75"
            href="tel:+31638570393"
          >
            +31 6 38 57 03 93
          </a>
          <span>Wilhelminakade 699, 3072 AP Rotterdam, The Netherlands</span>
        </address>

        <nav
          className="mt-10 grid max-w-[430px] grid-cols-2 gap-5"
          aria-label="Footer navigation"
        >
          {footerGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[var(--pe-muted)]">
                {group.label}
              </p>
              <ul className="mt-4 grid gap-2.5">
                {group.links.map((link) => (
                  <li key={`${group.label}-${link.label}`}>
                    <Link
                      className="text-[0.88rem] leading-[1.4] text-[var(--pe-ink)] transition-colors hover:text-[var(--pe-accent)]"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-11 flex flex-col gap-3.5 border-t border-[var(--pe-border)] pt-5 font-mono text-[0.8rem] leading-[1.5] text-[var(--pe-muted)] min-[640px]:flex-row min-[640px]:items-center min-[640px]:justify-between">
          <p>© 2026 10sorlabs. All rights reserved.</p>
          <p>Built for creators who&apos;d rather own than rent.</p>
        </div>
      </div>
    </footer>
  );
}
