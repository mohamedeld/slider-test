"use client";

import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
  KeyboardEvent,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SliderImage {
  src: string;
  alt?: string;
  blurDataURL?: string;
}

export interface ImageSliderProps {
  images: SliderImage[];
  maxDots?: number;
  autoPlay?: number;
  aspectRatio?: string;
  showCount?: boolean;
  className?: string;
  onIndexChange?: (index: number) => void;
  overlayContent?: React.ReactNode;
}

function getDotWindow(
  total: number,
  active: number,
  maxDots: number,
): { start: number; end: number } {
  if (total <= maxDots) return { start: 0, end: total - 1 };

  const half = Math.floor(maxDots / 2);
  let start = active - half;
  let end = start + maxDots - 1;

  if (start < 0) {
    start = 0;
    end = maxDots - 1;
  }
  if (end >= total) {
    end = total - 1;
    start = end - maxDots + 1;
  }
  return { start, end };
}

const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  maxDots = 5,
  autoPlay = 0,
  aspectRatio = "aspect-[16/7]",
  showCount = true,
  className,
  onIndexChange,
  overlayContent,
}) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = images.length;

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      if (isAnimating || next === current) return;
      setDirection(dir);
      setIsAnimating(true);
      setCurrent(next);
      onIndexChange?.(next);
      setTimeout(() => setIsAnimating(false), 350);
    },
    [isAnimating, current, onIndexChange],
  );

  const prev = useCallback(() => {
    go((current - 1 + total) % total, "left");
  }, [current, total, go]);

  const next = useCallback(() => {
    go((current + 1) % total, "right");
  }, [current, total, go]);

  useEffect(() => {
    if (!autoPlay) return;
    autoRef.current = setInterval(next, autoPlay);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [autoPlay, next]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const { start, end } = getDotWindow(total, current, maxDots);
  const dots = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  // Touch swipe
  const touchStart = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (delta > 50) prev();
    else if (delta < -50) next();
    touchStart.current = null;
  };

  if (!images.length) return null;

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-xl bg-zinc-900 select-none",
        aspectRatio,
        className,
      )}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Image slider"
      role="region"
    >
      <div
        className="flex h-full w-full transition-transform duration-350 ease-in-out will-change-transform"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image
              src={img.src}
              alt={img.alt ?? `Slide ${i + 1}`}
              fill
              priority={i === 0}
              className="object-cover"
              placeholder={img.blurDataURL ? "blur" : "empty"}
              blurDataURL={img.blurDataURL}
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/20 to-transparent" />

      {showCount && (
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-white backdrop-blur-sm">
          <Camera size={13} strokeWidth={2} />
          <span className="font-mono text-xs font-semibold tabular-nums">
            {current + 1} / {total}
          </span>
        </div>
      )}

      {overlayContent && (
        <div className="absolute bottom-10 left-0 right-0 px-4">
          {overlayContent}
        </div>
      )}

      {total > 1 && (
        <button
          aria-label="Previous image"
          onClick={prev}
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 z-10",
            "flex h-9 w-9 items-center justify-center rounded-full",
            "bg-white/20 backdrop-blur-sm border border-white/30 text-white",
            "opacity-0 group-hover:opacity-100 transition-all duration-200",
            "hover:bg-white/35 hover:scale-110 active:scale-95",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
          )}
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
      )}

      {total > 1 && (
        <button
          aria-label="Next image"
          onClick={next}
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 z-10",
            "flex h-9 w-9 items-center justify-center rounded-full",
            "bg-white/20 backdrop-blur-sm border border-white/30 text-white",
            "opacity-0 group-hover:opacity-100 transition-all duration-200",
            "hover:bg-white/35 hover:scale-110 active:scale-95",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
          )}
        >
          <ChevronRight size={20} strokeWidth={2.5} />
        </button>
      )}

      {total > 1 && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-[5px]"
          role="tablist"
          aria-label="Slides"
        >
          {start > 0 && (
            <span className="h-[6px] w-[6px] rounded-full bg-white/40 scale-75" />
          )}

          {dots.map((idx) => {
            const isActive = idx === current;
            // Scale down dots that are at the edges of the window (Bayut effect)
            const distFromEdge = Math.min(idx - start, end - idx);
            const isEdge = distFromEdge === 0 && total > maxDots;

            return (
              <button
                key={idx}
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => go(idx, idx > current ? "right" : "left")}
                className={cn(
                  "rounded-full transition-all duration-300 focus:outline-none",
                  isActive
                    ? "bg-white w-5 h-[6px]"
                    : isEdge
                      ? "bg-white/50 w-[5px] h-[5px] scale-75"
                      : "bg-white/60 w-[6px] h-[6px] hover:bg-white/90",
                )}
              />
            );
          })}

          {end < total - 1 && (
            <span className="h-[6px] w-[6px] rounded-full bg-white/40 scale-75" />
          )}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
