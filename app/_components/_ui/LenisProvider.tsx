"use client";

import { ReactLenis } from "lenis/react";
import React from "react";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.8, // Controls how smooth the scrolling is
        duration: 1.5,
        syncTouch: true, // keep touch & scroll in sync (valid option)
        touchMultiplier: 1.5, // boosts touch input sensitivity
        wheelMultiplier: 0.8, // default = 1, tweak if needed
        autoResize: true, // auto refresh on resize
      }}
    >
      {children}
    </ReactLenis>
  );
}
