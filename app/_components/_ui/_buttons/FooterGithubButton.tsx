"use client";

import gsap from "gsap";
import { FaSquareGithub } from "react-icons/fa6";
import Link from "next/link";
import { useRef } from "react";
import { TextReveal } from "../TextReveal";

export const FooterGithubButton = () => {
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const boxRef = useRef<HTMLAnchorElement | null>(null);

  const onMouseEnter = () => {
    gsap.to(arrowRef.current, {
      rotateY: 360,
      duration: 0.6,
      transformOrigin: "center center",
      ease: "power2.out",
    });
  };
  const onMouseLeave = () => {
    gsap.to(arrowRef.current, {
      rotateY: 0,
      duration: 0.6,
      transformOrigin: "center center",
      ease: "power2.in",
    });
  };

  return (
    <TextReveal
      stagger={0.1}
      type={"lines"}
      delay={0}
      animateOnScroll={true}
      mask={false}
    >
      <Link
        href={"https://github.com/FahimOrko/"}
        target="_blank"
        ref={boxRef}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        rel="noopener noreferrer"
        className={`text-stone-400 group hover:text-stone-300 transition-all duration-500 shadow-lg md:hover:shadow-stone-300 p-responsive-lr p-responsive-tb-small-v2 bg-stone-800 rounded-full border-2 text-center md:hover:translate-y-[4%] md:hover:translate-x-[4%] flex gap-2 md:gap-4 w-full h-full items-center justify-center subheading`}
      >
        <span ref={arrowRef}>
          <FaSquareGithub className="rotate-360" />
        </span>
        <span className="group-hover:text-stone-300">Github</span>
      </Link>
    </TextReveal>
  );
};
