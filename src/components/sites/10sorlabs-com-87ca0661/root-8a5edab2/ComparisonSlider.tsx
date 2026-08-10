"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { cn } from "@/lib/utils";
import type {
  TenSorComparisonItem,
  TenSorMediaAsset,
} from "@/types/ten-sor-labs";

import { ComparisonIcon } from "../shared/icons";

interface ComparisonSliderProps {
  item: TenSorComparisonItem;
  className?: string;
}

function clampPosition(value: number) {
  return Math.min(100, Math.max(0, value));
}

function ComparisonMedia({ asset }: { asset: TenSorMediaAsset }) {
  if (asset.kind === "video") {
    return (
      <video
        className="h-full w-full object-cover"
        src={asset.src}
        aria-label={asset.alt}
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }

  return (
    <img
      className="h-full w-full object-cover"
      src={asset.src}
      alt={asset.alt}
      draggable={false}
    />
  );
}

export function ComparisonSlider({
  item,
  className,
}: ComparisonSliderProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const activePointerRef = useRef<number | null>(null);
  const [position, setPosition] = useState(() =>
    clampPosition(item.initialPosition ?? 15),
  );

  function updateFromPointer(event: PointerEvent<HTMLDivElement>) {
    const frame = frameRef.current;

    if (!frame) {
      return;
    }

    const bounds = frame.getBoundingClientRect();
    const nextPosition = ((event.clientX - bounds.left) / bounds.width) * 100;
    setPosition(clampPosition(nextPosition));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    activePointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (activePointerRef.current !== event.pointerId) {
      return;
    }

    updateFromPointer(event);
  }

  function finishPointer(event: PointerEvent<HTMLDivElement>) {
    if (activePointerRef.current !== event.pointerId) {
      return;
    }

    updateFromPointer(event);
    activePointerRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let nextPosition: number | null = null;

    if (event.key === "ArrowLeft") {
      nextPosition = position - 2;
    } else if (event.key === "ArrowRight") {
      nextPosition = position + 2;
    } else if (event.key === "Home") {
      nextPosition = 0;
    } else if (event.key === "End") {
      nextPosition = 100;
    }

    if (nextPosition === null) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    setPosition(clampPosition(nextPosition));
  }

  return (
    <div
      ref={frameRef}
      className={cn(
        "relative cursor-ew-resize touch-none select-none overflow-hidden rounded-[12px] bg-black",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
    >
      <div className="absolute inset-0">
        <ComparisonMedia asset={item.after} />
      </div>

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ComparisonMedia asset={item.before} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold leading-none text-[var(--pe-ink)] shadow-sm backdrop-blur-sm">
        {item.label}
      </span>

      <div
        className="absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.25)]"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      />

      <div
        className="absolute top-1/2 z-30 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--pe-ink)] shadow-[0_2px_12px_rgba(0,0,0,0.28)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--pe-accent)] focus-visible:ring-offset-2"
        style={{ left: `${position}%` }}
        role="slider"
        tabIndex={0}
        aria-label={`${item.label} comparison`}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)} percent`}
        onKeyDown={handleKeyDown}
      >
        <ComparisonIcon className="size-4" />
      </div>
    </div>
  );
}
