"use client";

import { HeroData } from "@/app-v1/_data/data";
import HeroText from "./_ui/HeroText";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

interface HeroProps {
  heroData: HeroData;
  sansFont?: string;
  monoFont?: string;
}

export default function Hero({ heroData }: HeroProps) {
  const developerRef = useRef<HTMLDivElement>(null);
  const designerRef = useRef<HTMLDivElement>(null);
  const archiRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(developerRef.current, {
      yPercent: -100,
      duration: 1,
      // delay: 5,
      ease: "power3.inOut",
    })
      .to(developerRef.current, {
        yPercent: -200,
        duration: 1,
        ease: "power3.inOut",
      })
      .to(
        designerRef.current,
        {
          yPercent: -100,
          duration: 1,
          ease: "power3.inOut",
        },
        "<"
      )
      .to(developerRef.current, {
        yPercent: -300,
        duration: 1,
        ease: "power3.inOut",
      })
      .to(
        designerRef.current,
        {
          yPercent: -200,
          duration: 1,
          ease: "power3.inOut",
        },
        "<"
      )
      .to(
        archiRef.current,
        {
          yPercent: -100,
          duration: 1,
          ease: "power3.inOut",
        },
        "<"
      )
      .to(developerRef.current, {
        x: 0,
        duration: 1,
        ease: "power3.inOut",
      })
      .to(
        designerRef.current,
        {
          x: 0,
          duration: 1,
          ease: "power3.inOut",
        },
        "<"
      );
  }, []);

  return (
    <section
      id="hero"
      // style={{ backgroundImage: "var(--gradient-black-radial-bottom)" }}
      className="relative min-h-screen w-full z-0 select-none mb-[60dvh]"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%);",
      }}
    >
      {/* <div className="absolute inset-0 z-10 h-full w-full bg-black/40 blur-3xl" /> */}
      {/* <div className="bg-red-300 absolute inset-0 z-20 h-[40dvh] md:h-full w-full overflow-hidden leading-none px-8 lg:px-10">
        <div className="h-full w-full flex flex-col p-responsive  gap-4 items-start justify-center">
          <HeroText text={"Designer"} font={sansFont} />
          <HeroText text={"Developer"} font={sansFont} />
        </div>
        
      </div> */}

      <div
        // ref={aboutRef}
        className="about flex flex-col w-full h-screen justify-center items-start overflow-hidden relative p-responsive-lr"
      >
        {/* --------------------------------------------------------------- */}
        {/* image cards */}

        <div
          ref={developerRef}
          className="w-[74%] h-1/9 lg:h-[30%] relative translate-x-[14%] translate-y-[300%] p-responsive-tb "
        >
          <Image
            fill={true}
            src={"hero-developer.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>

        <div
          ref={designerRef}
          className="w-[68%] h-1/9 lg:h-[30%] relative translate-x-[20%]  translate-y-[200%] p-responsive-tb"
        >
          <Image
            fill={true}
            src={"hero-designer.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>
        <div
          ref={archiRef}
          className="w-[100%] h-1/9 lg:h-[30%] relative translate-y-[100%] p-responsive-tb "
        >
          <Image
            fill={true}
            src={"hero-archi.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
