"use client";

import { ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedMaskedBoxesProps {
  children: ReactNode;
  className?: string;
}

export const AnimatedMaskedBoxes = ({
  className,
  children,
}: AnimatedMaskedBoxesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !boxRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          end: "bottom center",
          scrub: true,
        },
      });

      tl.to(boxRef.current, {
        xPercent: 100,
        duration: 1,
        ease: "power3.out",
        borderRadius: "random(30%, 100%)",
      });

      return () => {
        tl.kill();
        tl.scrollTrigger?.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`relative mask-nothing-inside p-responsive-lr p-responsive-tb text-stone-900 bg-stone-400 border-8 border-stone-900 rounded-md font-bold ${className}`}
    >
      <div
        ref={boxRef}
        className="absolute inset-0 w-full h-full bg-stone-900"
      />
      {children}
    </div>
  );
};
