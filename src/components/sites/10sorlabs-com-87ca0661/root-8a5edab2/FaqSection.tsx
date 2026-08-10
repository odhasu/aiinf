"use client";

import { useState } from "react";

import type { TenSorFaqItem } from "@/types/ten-sor-labs";

import { PlusIcon } from "../shared/icons";

const faqItems = [
  {
    question: "What if I get stuck?",
    answer: "You'll get access to direct support whenever you need help.",
  },
  {
    question: "Can I generate unrestricted content with this?",
    answer:
      "Yes. It's your own system. Nobody but you decides what you create with it.",
  },
  {
    question: "Do I need a powerful computer?",
    answer:
      "No. With cloud GPUs, the entire system can run from virtually any computer.",
  },
  {
    question: "How much does cloud GPU usage cost?",
    answer:
      "Usually just a few dollars for an entire generation session, depending on what you're creating.",
  },
  {
    question: "Are there any subscriptions?",
    answer: "No. Pay once and keep access forever.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "No. Everything is explained step-by-step and designed for beginners.",
  },
  {
    question: "Does this work on Mac?",
    answer:
      "Yes. Since you can use cloud GPUs, your operating system doesn't matter.",
  },
  {
    question: "Do I need to use paid AI tools?",
    answer:
      "It is optional. The core system is built around running free models yourself.",
  },
] satisfies TenSorFaqItem[];

export function FaqSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggleItem(index: number) {
    setOpenItems((currentItems) => {
      const nextItems = new Set(currentItems);

      if (nextItems.has(index)) {
        nextItems.delete(index);
      } else {
        nextItems.add(index);
      }

      return nextItems;
    });
  }

  return (
    <section id="faq" className="px-5 py-[var(--pe-section-y)]">
      <div className="mx-auto max-w-[760px]">
        <h2 className="mb-5 text-[clamp(1.55rem,5.5vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--pe-ink)]">
          Frequently asked questions
        </h2>

        <div className="grid gap-2.5">
          {faqItems.map((item, index) => {
            const isOpen = openItems.has(index);
            const triggerId = `faq-trigger-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={item.question}
                className="overflow-hidden rounded-[20px] border border-[var(--pe-border)] bg-white shadow-[0_10px_30px_rgba(27,29,26,0.04)]"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    className="flex w-full items-center justify-between gap-5 px-5 py-[18px] text-left text-[0.95rem] font-semibold leading-[1.4] text-[var(--pe-ink)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--pe-accent)]"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(index)}
                  >
                    <span>{item.question}</span>
                    <PlusIcon
                      className={`size-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={answerId}
                  className={`grid transition-[grid-template-rows] duration-[220ms] ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  role="region"
                  aria-labelledby={triggerId}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-5 pb-[18px] text-[0.92rem] leading-[1.5] text-[var(--pe-muted)]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
