"use client";

import gsap from "gsap";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { useRef } from "react";
import { TextReveal } from "../TextReveal";

export const FooterLinkdinButton = () => {
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const boxRef = useRef<HTMLAnchorElement | null>(null);

  const onMouseEnter = () => {
    gsap.to(arrowRef.current, {
      rotate: -360,
      duration: 0.6,
      ease: "power2.out",
    });
  };
  const onMouseLeave = () => {
    gsap.to(arrowRef.current, {
      rotate: 0,
      duration: 0.6,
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
        href={"https://www.linkedin.com/in/fahim-abrar-orko-2a211524a/"}
        target="_blank"
        ref={boxRef}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        rel="noopener noreferrer"
        className={`text-stone-400 group hover:text-stone-300 transition-all duration-500 shadow-lg md:hover:shadow-stone-300 p-responsive-lr p-responsive-tb-small-v2 bg-stone-800 rounded-full border-2 text-center md:hover:translate-y-[4%] md:hover:translate-x-[4%] flex gap-2 md:gap-4 w-full h-full items-center justify-center subheading`}
      >
        <span ref={arrowRef}>
          <FaLinkedin className="rotate-360" />
        </span>
        <span className="group-hover:text-stone-300">Linkedin</span>
      </Link>
    </TextReveal>
  );
};
