'use client';

import { useParallax } from "@/hooks/useParallax";
import { ReactNode } from "react";

type ParallaxWrapperProps = {
  children: ReactNode;
  speed?: number;
  maxOffset?: number;
  reverse?: boolean;
  className?: string;
}

export default function ParallaxWrapper({
  children,
  speed = 0.2,
  maxOffset = 200,
  reverse = false,
  className,
}: ParallaxWrapperProps) {
  const ref = useParallax<HTMLDivElement>({
    speed, maxOffset, reverse
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}