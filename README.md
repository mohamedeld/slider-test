# ImageSlider Component

A reusable, modern image carousel built with React + TypeScript, Next.js Image, and TailwindCSS.

## Features

- Image sliding
- Autoplay support
- Swipe gestures
- Keyboard navigation
- Pagination dots with dynamic window
- Overlay content support
- Accessibility support
- Responsive design

## Props

### SliderImage

```ts
export interface SliderImage {
  src: string;
  alt?: string;
  blurDataURL?: string;
}
```

### ImageSliderProps

```ts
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
```

## Usage

```tsx
<ImageSlider
  images={[{ src: "/1.jpg" }, { src: "/2.jpg" }, { src: "/3.jpg" }]}
  autoPlay={3000}
  maxDots={5}
  aspectRatio="aspect-[16/9]"
  showCount
/>
```

## Behavior

### Navigation

- Arrow Left → Previous slide
- Arrow Right → Next slide

### Swipe

- Swipe left → Next slide
- Swipe right → Previous slide

### Autoplay

Automatically changes slides using interval if `autoPlay` is set.

## Implementation Notes

- Uses `translateX` for smooth transitions
- Uses `useCallback` for optimized navigation
- Uses `useRef` for interval and touch handling
- Next.js Image optimization enabled with blur placeholder

## Accessibility

- aria-labels included
- role="region" for slider
- keyboard navigation enabled
- alt text support for images

## Suggested Improvements

- Pause autoplay on hover
- Add smooth directional animations
- Add infinite loop cloning
- Add lazy loading for non-visible slides
