"use client";

import { HeroData } from "@/app-v1/_data/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import { TextReveal } from "./_ui/TextReveal";
import { ScrollTrigger } from "gsap/all";

interface HeroProps {
  heroData?: HeroData;
  barlowFont?: string;
}

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ heroData, barlowFont }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardRef.current || !sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardRef.current,
        start: "60% center",
        pin: true,
        scrub: true,
      },
    });

    gsap.fromTo(
      cardRef.current,
      {
        yPercent: 140,
        scale: 1.4,
        autoAlpha: 0.6,
      },
      {
        yPercent: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 1.4,
        ease: "power3.inOut",
      }
    );

    tl.to(cardRef.current, {
      rotate: 5,
      scale: 0.8,
      autoAlpha: 0.4,
      ease: "power2.out",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`flex h-screen w-full z-0 select-none mb-[100dvh] items-end justify-center tracking-[0.3rem] font-bold mask-nothing-inside overflow-hidden `}
    >
      <div ref={cardRef} className="relative w-full h-[80%]">
        <div className="absolute top-1/2 -translate-y-1/2 translate-x-8 md:left-1/2 md:-translate-x-2/3 min-w-fit text-start text-stone-300/80 z-20 p-responsive-lr">
          <div className="big-card-text text-nowrap">
            <TextReveal rotation={true}>
              <h1 className="mask-nothing-inside p-responsive-tb-small -translate-x-6">
                I turn ideas
              </h1>

              <h1 className="mask-nothing-inside p-responsive-tb-small translate-x-1">
                into
                <span className="text-accent-500/90"> pixels</span>
              </h1>

              <h1 className="mask-nothing-inside p-responsive-tb-small -translate-x-4">
                bugs into
              </h1>
              <h1 className="mask-nothing-inside p-responsive-tb-small translate-x-4">
                <span className="text-accent-500/90"> lessons</span>
              </h1>

              <h1 className="mask-nothing-inside p-responsive-tb-small">
                projects into
              </h1>
              <h1 className="mask-nothing-inside p-responsive-tb-small translate-x-6">
                <span className="text-accent-500/90"> products</span>
              </h1>
            </TextReveal>
          </div>
        </div>

        <Image
          fill={true}
          src={".svg"}
          alt="profile-pic"
          className="object-contain object-bottom text-stone-300 bg-red-800/10"
        />
      </div>
    </section>
  );
}
