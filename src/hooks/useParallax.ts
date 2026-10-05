'use client'

import { useEffect, useRef } from "react";

type UseParallaxOptions = {
  speed?: number;
  maxOffset?: number;
  reverse?: boolean;
};

export function useParallax<T extends HTMLElement>({
  speed = 0.2,
  maxOffset = 150,
  reverse = false,
}: UseParallaxOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ticking = false;

    const updateParallax = () => {
      const element = ref.current;

      if (!element) {
        ticking = false;
        return;
      }

      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;

      const progress = (vh - rect.top) / (vh + rect.height);
      const clampedProgress = Math.min(Math.max(progress, 0), 1);

      const travel = clampedProgress * (vh + rect.height);
      const offset = Math.min(travel * speed, maxOffset);
      const direction = reverse ? 1 : -1;

      element.style.transform = `translateY(${direction * offset}px)`;

      ticking = false;
    };

    function handleScroll() {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(updateParallax);
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, maxOffset, reverse])

  return ref;
}