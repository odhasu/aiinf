"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { CartIcon, CloseIcon } from "../shared/icons";

const ASSET_ROOT = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

interface HeaderCartProps {
  hasProduct: boolean;
  onClearProduct?: () => void;
}

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function HeaderCart({ hasProduct, onClearProduct }: HeaderCartProps) {
  const [isOpen, setIsOpen] = useState(false);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const hasOpenedRef = useRef(false);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) {
      if (hasOpenedRef.current) {
        cartButtonRef.current?.focus();
      }
      return;
    }

    hasOpenedRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );
      const firstElement = focusableElements.at(0);
      const lastElement = focusableElements.at(-1);

      if (!firstElement || !lastElement) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-[100] h-[67px] border-b border-[#E6E7E0] bg-[#F6F7FB]">
        <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md text-[16px] font-semibold text-[#1B1D1A] no-underline"
            aria-label="10sorlabs home"
          >
            <Image
              src={`${ASSET_ROOT}/images/logo.png`}
              alt=""
              width={30}
              height={30}
              className="size-[30px] object-contain"
              preload
            />
            <span>10sorlabs</span>
          </Link>

          <button
            ref={cartButtonRef}
            type="button"
            aria-label="Open cart"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-controls={titleId}
            onClick={() => setIsOpen(true)}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#E6E7E0] bg-white text-[#1B1D1A] shadow-[0_1px_2px_rgba(20,30,20,0.04)] transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px hover:border-[#CFD1CA] hover:bg-[#FAFAFA]"
          >
            <CartIcon className="size-[22px]" />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[200] transition-opacity duration-[220ms] ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close cart"
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 cursor-default bg-[rgba(20,22,26,0.44)] backdrop-blur-[2px]"
        />

        <section
          ref={panelRef}
          id={titleId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${titleId}-heading`}
          className={`absolute inset-y-0 right-0 flex w-full max-w-[450px] flex-col bg-white p-6 text-[#1B1D1A] shadow-[-18px_0_44px_rgba(20,30,20,0.12)] transition-transform duration-[220ms] ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 id={`${titleId}-heading`} className="text-[24px] leading-none font-semibold">
              Cart
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close cart"
              onClick={() => setIsOpen(false)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full text-[#1B1D1A] transition-colors duration-150 hover:bg-[#F6F7FB]"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          {hasProduct ? (
            <div className="flex min-h-0 flex-1 flex-col pt-10">
              <div className="flex gap-4 border-b border-[#E6E7E0] pb-6">
                <div className="relative h-[96px] w-[77px] shrink-0 overflow-hidden rounded-[12px] bg-[#F6F7FB]">
                  <Image
                    src={`${ASSET_ROOT}/images/toolkit-package.webp`}
                    alt="10sorlabs AI Toolkit"
                    fill
                    sizes="77px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-[16px] leading-6 font-semibold">10sorlabs AI Toolkit</h3>
                  <p className="mt-1 text-[15px] leading-6 text-[#5E635C]">€37,00</p>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#5E635C]">Quantity: 1</span>
                    {onClearProduct ? (
                      <button
                        type="button"
                        onClick={onClearProduct}
                        className="cursor-pointer rounded-full px-2 py-1 text-[13px] font-medium text-[#5E635C] underline-offset-4 transition-colors duration-150 hover:text-[#1B1D1A] hover:underline"
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="mt-auto w-full cursor-pointer rounded-full bg-[#14161A] px-5 py-[15px] text-center text-[15px] leading-5 font-semibold text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-black"
              >
                Unlock The Full System · €37,00
              </button>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center pb-[10vh] text-center">
              <CartIcon className="mb-5 size-8 text-[#4F63E8]" />
              <p className="text-[16px] leading-6">Your cart is empty</p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-5 cursor-pointer rounded-full bg-[#14161A] px-6 py-[14px] text-[16px] leading-5 font-medium text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-black"
              >
                Continue shopping
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
