"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const HowItAllBegan = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom center",
        scrub: true,
      },
    });

    tl.to(containerRef.current, {
      yPercent: 30,
      width: "50%",
      ease: "power1.inOut",
      duration: 0.8,
    });

    return () => {
      tl.kill();
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  return (
    <div className="flex h-[30dvh] md:h-[60dvh] w-full items-end justify-center overflow-hidden">
      <div
        ref={containerRef}
        className="w-full aspect-[21/4] relative p-responsive-tb z-50"
      >
        <Image
          fill={true}
          src={"exp-howitallbegan.svg"}
          alt="how-it-all-began"
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default HowItAllBegan;
