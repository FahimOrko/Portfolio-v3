"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { ReactNode, useRef, useState, useEffect } from "react";

interface OutsideLinksButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean;
  isNav?: boolean;
  projectCard?: boolean;
}

export const OutsideLinksButton = ({
  href,
  className,
  children,
  download = false,
  isNav = false,
  projectCard = false,
}: OutsideLinksButtonProps) => {
  const underLineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLAnchorElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 1200);
    }
  }, []);

  useEffect(() => {
    if (isHovered) tl.current?.play();
    else tl.current?.reverse();
  }, [isHovered]);

  useGSAP(() => {
    if (isMobile) return;
    if (!underLineRef.current || !containerRef.current) return;

    tl.current = gsap
      .timeline({ paused: true })
      .to(underLineRef.current, {
        xPercent: 200,
        ease: "power2.inOut",

        duration: 0.5,
      })
      .to(
        containerRef.current,
        {
          yPercent: -5,
          xPercent: 5,
          scale: 1.1,
          ease: "power2.inOut",
          duration: 0.5,
        },
        "<"
      );
  }, [underLineRef, containerRef]);

  if (!isNav && !projectCard)
    return (
      <Link
        download={download}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`text-stone-300 ${className} shadow-lg p-responsive-lr p-responsive-tb-small-v2 bg-stone-800 rounded-full border-2 text-center`}
      >
        {children}
      </Link>
    );

  if (isNav)
    return (
      <Link
        ref={containerRef}
        download={download}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`mask-nothing-inside nav p-responsive-lr-small ${
          isMobile ? "glow-stone-text hover:text-stone-300" : "glow-stone-text"
        } ${className}`}
      >
        {children}
        <div
          ref={underLineRef}
          className="rounded-full h-0.5 lg:h-1 w-full bg-stone-300 -translate-x-[200%]"
        />
      </Link>
    );

  if (projectCard)
    return (
      <Link
        ref={containerRef}
        download={download}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`mask-nothing-inside nav p-responsive-lr p-responsibe-tb glow-stone-text-dark hover:text-stone-300 p-responsive-lr p-responsive-tb-small-v2 bg-stone-800 rounded-full border-stone-400 border-1 " ${className}`}
      >
        {children}
        <div
          ref={underLineRef}
          className={`h-0.5 lg:h-1 w-full bg-stone-300 
            ${!isMobile ? "hidden" : "-translate-x-[200%]"} `}
        />
      </Link>
    );
};
