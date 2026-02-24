"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { ReactNode } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 1,
        duration: 0,
        smoothWheel: true,
        wheelMultiplier: 1.2,
      }}
    >
      {children}
    </ReactLenis>
  );
}
