"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedHeaderTextProps {
  className?: string;
  children: React.ReactNode;
}

export const AnimatedHeaderText = ({ children }: AnimatedHeaderTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
        end: "bottom 80%",
      },
    });

    tl.from(containerRef.current, {
      autoAlpha: 0,
      yPercent: 50,
    });

    tl.to(containerRef.current, {
      autoAlpha: 1,
      yPercent: 0,
      duration: 0.4,
      ease: "power3.out",
    });
  }, []);

  return (
    <div
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
      }}
    >
      <div ref={containerRef}>{children}</div>
    </div>
  );
};
