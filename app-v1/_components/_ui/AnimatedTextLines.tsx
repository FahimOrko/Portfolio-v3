"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextLinesProps {
  text: string;
  className?: string;
  withlogo?: boolean;
}

export const AnimatedTextLines = ({
  text,
  className,
  withlogo = true,
}: AnimatedTextLinesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<HTMLParagraphElement[]>([]);

  const lines = text.split("\n").filter((line) => line.trim() !== "");

  useGSAP(() => {
    if (lineRefs.current.length > 0 && containerRef.current) {
      gsap.from(lineRefs.current, {
        y: 100,
        opacity: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
        },
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%);",
      }}
    >
      {lines.map((line, index) => (
        <p
          key={index}
          ref={(el) => {
            if (el) lineRefs.current[index] = el;
          }}
          className="block leading-relaxed text-pretty pb-2 md:pb-4"
        >
          {withlogo ? `⭕ ${line}` : `${line}`}
        </p>
      ))}
    </div>
  );
};
