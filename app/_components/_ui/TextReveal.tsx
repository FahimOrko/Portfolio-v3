"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React, { useRef, ReactNode } from "react";

interface TextRevealProps {
  animateOnScroll?: boolean;
  delay?: number;
  type?: "chars" | "words" | "lines";
  stagger?: number;
  rotation?: boolean;
  mask?: boolean;
  children: ReactNode;
}

gsap.registerPlugin(ScrollTrigger, SplitText);

export const TextReveal = ({
  children,
  animateOnScroll = false,
  delay = 1,
  type = "words",
  stagger = 0.08,
  rotation = false,
  mask = false,
}: TextRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Split the text
      const split = SplitText.create(containerRef.current, {
        type: type,
        wordsClass: "word++",
        charsClass: "char++",
        linesClass: "line++",
        autoSplit: false,
        mask: mask ? type : undefined,
      });

      const allElements = split[type];

      gsap.set(allElements, {
        yPercent: 200,
        rotation: rotation ? "random(-30,30)" : 0,
      });

      if (animateOnScroll) {
        gsap.to(allElements, {
          yPercent: 0,
          duration: 1.2,
          stagger: stagger,
          ease: "power4.out",
          delay,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
          },
        });
      } else {
        gsap.to(allElements, {
          yPercent: 0,
          duration: 1.2,
          rotation: 0,
          stagger: {
            each: stagger,
            from: "random",
          },
          ease: "power4.out",
          delay,
        });
      }

      return () => split.revert();
    },
    {
      scope: containerRef,
      dependencies: [animateOnScroll, delay, stagger, type, rotation],
    }
  );

  return <div ref={containerRef}>{children}</div>;
};
