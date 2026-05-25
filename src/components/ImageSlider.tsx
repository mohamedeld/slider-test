"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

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
  ShowCountContent?: (props: {
    current: number;
    total: number;
  }) => React.ReactNode;
}

function getVisibleDots(
  current: number,
  total: number,
  maxDots: number,
): { index: number; role: "active" | "edge" | "normal" }[] {
  if (total <= maxDots) {
    return Array.from({ length: total }, (_, i) => ({
      index: i,
      role: i === current ? "active" : "normal",
    }));
  }

  const half = Math.floor(maxDots / 2);
  let start = Math.max(0, current - half);
  const end = Math.min(total - 1, start + maxDots - 1);
  start = Math.max(0, end - maxDots + 1);

  return Array.from({ length: end - start + 1 }, (_, i) => {
    const index = start + i;
    const isFirst = i === 0;
    const isLast = i === end - start;
    const isActive = index === current;
    const role: "active" | "edge" | "normal" = isActive
      ? "active"
      : (isFirst && start > 0) || (isLast && end < total - 1)
        ? "edge"
        : "normal";
    return { index, role };
  });
}

const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  autoPlay = 0,
  aspectRatio = "aspect-[16/7]",
  showCount = true,
  className,
  onIndexChange,
  overlayContent,
  maxDots = 5,
  ShowCountContent,
}) => {
  const [current, setCurrent] = React.useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const total = images.length;

  if (!total) return null;

  const visibleDots = getVisibleDots(current, total, maxDots);

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-xl bg-black select-none",
        "[--swiper-navigation-size:26px]",
        "[--swiper-navigation-color:white]",
        aspectRatio,
        className,
      )}
    >
      <Swiper
        modules={[Navigation, A11y, Autoplay, Keyboard]}
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: ".swiper-btn-next",
          prevEl: ".swiper-btn-prev",
        }}
        keyboard={{ enabled: true }}
        autoplay={
          autoPlay > 0
            ? {
                delay: autoPlay,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        loop={total > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          const idx = swiper.realIndex;
          setCurrent(idx);
          onIndexChange?.(idx);
        }}
        className="h-full w-full"
        a11y={{
          prevSlideMessage: "Previous image",
          nextSlideMessage: "Next image",
        }}
      >
        {images?.map((img, i) => (
          <SwiperSlide key={i} className="relative h-full w-full">
            <Image
              src={img.src}
              alt={img.alt ?? `Slide ${i + 1}`}
              fill
              priority={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className="object-cover"
              placeholder={img.blurDataURL ? "blur" : "empty"}
              blurDataURL={img.blurDataURL}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
          </SwiperSlide>
        ))}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black/20 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black/20 to-transparent" />

        {showCount && ShowCountContent?.({ current: current + 1, total })}

        {overlayContent && (
          <div className="absolute bottom-10 left-0 right-0 z-20 px-4">
            {overlayContent}
          </div>
        )}

        {/* Custom dot pagination */}
        {total > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1">
            {visibleDots.map(({ index, role }) => (
              <button
                key={index}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => swiperRef.current?.slideToLoop(index)}
                className={cn(
                  "rounded-full transition-all duration-300",
                  role === "active"
                    ? "bg-white w-5 h-[6px]"
                    : role === "edge"
                      ? "bg-white/50 w-[5px] h-[5px] scale-75"
                      : "bg-white/60 w-[6px] h-[6px] hover:bg-white/90",
                )}
              />
            ))}
          </div>
        )}

        {total > 1 && (
          <>
            <button
              aria-label="Previous image"
              className={cn(
                "swiper-btn-prev",
                "absolute left-3 top-1/2 -translate-y-1/2 z-20",
                "flex h-9 w-9 items-center justify-center rounded-full",
                "bg-white/20 backdrop-blur-sm border border-white/30 text-white",
                "opacity-0 group-hover:opacity-100 transition-all duration-200",
                "hover:bg-white/35 hover:scale-110 active:scale-95",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                "swiper-button-disabled:opacity-30 swiper-button-disabled:pointer-events-none",
              )}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              aria-label="Next image"
              className={cn(
                "swiper-btn-next",
                "absolute right-3 top-1/2 -translate-y-1/2 z-20",
                "flex h-9 w-9 items-center justify-center rounded-full",
                "bg-white/20 backdrop-blur-sm border border-white/30 text-white",
                "opacity-0 group-hover:opacity-100 transition-all duration-200",
                "hover:bg-white/35 hover:scale-110 active:scale-95",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                "swiper-button-disabled:opacity-30 swiper-button-disabled:pointer-events-none",
              )}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </Swiper>
    </div>
  );
};

export default ImageSlider;
