"use client";

import { HeroData } from "@/app-v1/_data/data";
import HeroText from "./_ui/HeroText";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import LiquidEther from "./_ui/LiquidEther";

interface HeroProps {
  heroData: HeroData;
  sansFont?: string;
  monoFont?: string;
}

export default function Hero({ heroData }: HeroProps) {
  const developerRef = useRef<HTMLDivElement>(null);
  const designerRef = useRef<HTMLDivElement>(null);
  const archiRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="hero"
      className="relative h-screen w-full z-0 select-none mb-[60dvh]"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%);",
      }}
    >
      <div className="grid grid-rows-3 grid-cols-4 w-full h-full">
        <div
          ref={developerRef}
          className="relative p-responsive-tb row-span-1 col-span-3 w-full h-full 100"
        >
          <Image
            fill={true}
            src={"hero-designer.svg"}
            alt="designer"
            className="object-contain"
          />
        </div>

        <div className="row-span-1 col-span-1 200"></div>

        <div className="row-span-1 col-span-4 300"></div>

        <div className="row-span-1 col-span-1 400"></div>

        <div
          ref={developerRef}
          className="500 relative p-responsive-tb row-span-1 col-span-3 w-full h-full"
        >
          <Image
            fill={true}
            src={"hero-developer.svg"}
            alt="developer"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
