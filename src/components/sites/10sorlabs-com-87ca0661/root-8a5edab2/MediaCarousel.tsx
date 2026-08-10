"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import type { TenSorCarouselCard } from "@/types/ten-sor-labs";

const assetRoot = "/sites/10sorlabs-com-87ca0661/root-8a5edab2";

const cards: TenSorCarouselCard[] = [
  {
    id: "generation-main",
    src: `${assetRoot}/videos/carousel-main.webm`,
    alt: "AI-generated group of friends",
    kind: "video",
  },
  {
    id: "selfie-31",
    src: `${assetRoot}/images/carousel-selfie-31.webp`,
    alt: "AI-generated creator wearing a red cap",
    kind: "image",
  },
  {
    id: "generation-two",
    src: `${assetRoot}/videos/carousel-2.webm`,
    alt: "Locally generated AI creator video",
    kind: "video",
  },
  {
    id: "selfie-35",
    src: `${assetRoot}/images/carousel-selfie-35.webp`,
    alt: "AI-generated lifestyle portrait",
    kind: "image",
  },
  {
    id: "generation-three",
    src: `${assetRoot}/videos/carousel-3.webm`,
    alt: "Locally generated AI influencer video",
    kind: "video",
  },
  {
    id: "selfie-20",
    src: `${assetRoot}/images/carousel-selfie-20.webp`,
    alt: "AI-generated fashion selfie",
    kind: "image",
  },
  {
    id: "generation-four",
    src: `${assetRoot}/videos/carousel-4.webm`,
    alt: "AI-generated short-form creator video",
    kind: "video",
  },
  {
    id: "selfie-28",
    src: `${assetRoot}/images/carousel-selfie-28.webp`,
    alt: "AI-generated social media portrait",
    kind: "image",
  },
  {
    id: "generation-five",
    src: `${assetRoot}/videos/carousel-5.webm`,
    alt: "AI-generated vertical creator video",
    kind: "video",
  },
  {
    id: "selfie-27",
    src: `${assetRoot}/images/carousel-selfie-27.webp`,
    alt: "AI-generated influencer selfie",
    kind: "image",
  },
  {
    id: "selfie-21",
    src: `${assetRoot}/images/carousel-selfie-21.webp`,
    alt: "AI-generated casual portrait",
    kind: "image",
  },
];

const dragThreshold = 70;

interface DragState {
  pointerId: number;
  startX: number;
  currentX: number;
}

function wrapIndex(index: number) {
  return ((index % cards.length) + cards.length) % cards.length;
}

function getWrappedPosition(index: number, activeIndex: number) {
  let position = index - activeIndex;
  const half = cards.length / 2;

  if (position > half) {
    position -= cards.length;
  } else if (position < -half) {
    position += cards.length;
  }

  return position;
}

function getDepthClasses(distance: number) {
  if (distance < 0.5) {
    return "z-50 opacity-100";
  }

  if (distance < 1.5) {
    return "z-40 opacity-100";
  }

  if (distance < 2.5) {
    return "z-30 opacity-90";
  }

  if (distance < 3.5) {
    return "z-20 opacity-65";
  }

  return "z-10 opacity-35";
}

export function MediaCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef<DragState | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) {
      return;
    }

    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      currentX: event.clientX,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    drag.currentX = event.clientX;
    setDragOffset(event.clientX - drag.startX);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const offset = drag.currentX - drag.startX;
    const steps = Math.round(-offset / dragThreshold);

    if (steps !== 0) {
      setActiveIndex((current) => wrapIndex(current + steps));
    }

    dragState.current = null;
    setDragOffset(0);
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const cancelDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId !== event.pointerId) {
      return;
    }

    dragState.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((current) => wrapIndex(current - 1));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((current) => wrapIndex(current + 1));
    }
  };

  return (
    <section
      aria-labelledby="media-carousel-title"
      className="overflow-hidden pt-6 min-[750px]:pt-11"
    >
      <h2
        id="media-carousel-title"
        className="mx-auto max-w-[760px] px-5 text-center text-[clamp(1.55rem,3vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em]"
      >
        20 seconds. Local generation. No limits.
      </h2>

      <div
        role="region"
        aria-label={`AI generation carousel, item ${activeIndex + 1} of ${cards.length}`}
        aria-roledescription="carousel"
        tabIndex={0}
        className={`relative h-[420px] w-full select-none [--fan-gap:145px] [perspective:1600px] [touch-action:pan-y] min-[750px]:h-[700px] min-[750px]:[--fan-gap:230px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={cancelDrag}
        onLostPointerCapture={cancelDrag}
      >
        {cards.map((card, index) => {
          const position = getWrappedPosition(index, activeIndex);
          const distance = Math.abs(position);
          const rotationY = Math.max(-38, Math.min(38, position * -14));
          const rotationZ = Math.max(-13, Math.min(13, position * 4.5));
          const scale = Math.max(0.82, 1.1 - distance * 0.12);
          const depth = -Math.min(distance, 5) * 58;
          const isActive = index === activeIndex;

          return (
            <div
              key={card.id}
              aria-hidden={!isActive}
              aria-label={isActive ? card.alt : undefined}
              className={`pointer-events-none absolute top-1/2 left-1/2 h-[344px] w-[275px] overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_18px_50px_rgba(20,30,20,0.12)] will-change-transform min-[750px]:h-[550px] min-[750px]:w-[440px] ${
                isDragging
                  ? "transition-none"
                  : "transition-[transform] duration-[350ms] ease-[cubic-bezier(0.22,0.8,0.26,1)]"
              } ${getDepthClasses(distance)}`}
              style={{
                transform: `translate3d(calc(-50% + (var(--fan-gap) * ${position}) + ${dragOffset}px), -50%, ${depth}px) rotateY(${rotationY}deg) rotateZ(${rotationZ}deg) scale(${scale})`,
              }}
            >
              {card.kind === "video" ? (
                <video
                  aria-label={card.alt}
                  autoPlay
                  className="h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source src={card.src} type="video/webm" />
                </video>
              ) : (
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 750px) 440px, 275px"
                  className="object-cover"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
