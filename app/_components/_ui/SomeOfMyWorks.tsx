"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const SomeOfMyWorks = () => {
  const firstContainerRef = useRef<HTMLDivElement>(null);
  const secondContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!firstContainerRef.current || !secondContainerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: firstContainerRef.current,
        endTrigger: secondContainerRef.current,
        start: "top bottom",
        end: "bottom 80%",
        scrub: true,
      },
    });

    tl.to(firstContainerRef.current, {
      xPercent: -50,
      ease: "power1.inOut",
      scale: 0.7,
      duration: 0.8,
    }).to(
      secondContainerRef.current,
      {
        xPercent: 0,
        ease: "power1.inOut",
        scale: 0.7,
        duration: 0.8,
      },
      "<"
    );

    return () => {
      tl.kill();
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  return (
    <div className="flex mt-[20dvh] h-[60dvh] 3xl:h-[80dvh] w-full items-end justify-center overflow-hidden">
      <div className="flex flex-col w-full  md:w-[80%]  h-fit gap-y-4 md:gapy-y-6 p-responsive-lr">
        {/* first container  */}
        <div
          ref={firstContainerRef}
          className="w-full aspect-[21/4] relative p-responsive-tb z-50 translate-x-[50%]"
        >
          <Image
            fill={true}
            src={"project-someof.svg"}
            alt="how-it-all-began"
            className="object-contain"
          />
        </div>
        {/* second container */}
        <div
          ref={secondContainerRef}
          className="w-full aspect-[21/4] relative p-responsive-tb z-50 -translate-x-[50%]"
        >
          <Image
            fill={true}
            src={"project-myworks.svg"}
            alt="how-it-all-began"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SomeOfMyWorks;
