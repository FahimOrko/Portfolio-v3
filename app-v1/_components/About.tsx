"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { AboutData } from "../_data/data";
import { AnimatedTextLines } from "./_ui/AnimatedTextLines";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  aboutData: AboutData;
}

export default function About({ aboutData }: AboutProps) {
  const aboutTextDivRef = useRef<HTMLDivElement>(null);
  const aboutTextRef = useRef<HTMLHeadingElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const aboutHeadersRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    // for the about images to slide in from left and right

    ScrollTrigger.create({
      trigger: aboutRef.current,
      start: "top bottom",
      end: "top top",
      scrub: 1,
      onUpdate: (self) => {
        const headers = aboutHeadersRef.current;

        gsap.set(headers[0], {
          x: `${100 - self.progress * 100}%`,
          ease: "power1.",
        });
        gsap.set(headers[1], {
          x: `${-100 + self.progress * 100}%`,
          ease: "power1.in",
        });
        gsap.set(headers[2], {
          x: `${100 - self.progress * 100}%`,
          ease: "power1.in",
        });
      },
    });

    ScrollTrigger.create({
      trigger: aboutRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 2}`,
      pin: true,
      scrub: 1,
      pinSpacing: false,

      onUpdate: (self) => {
        const headers = aboutHeadersRef.current;

        if (self.progress <= 0.5) {
          const yProgress = self.progress / 0.5;

          gsap.set(headers[0], {
            y: `${yProgress * 100}%`,
            ease: "power1.in",
          });
          gsap.set(headers[2], {
            y: `${yProgress * -100}%`,
            ease: "power1.in",
          });
        } else {
          gsap.set(headers[0], { y: "100%", ease: "power1.in" });
          gsap.set(headers[2], { y: "-100%", ease: "power1.in" });

          const scaleProgress = (self.progress - 0.5) / 0.5;
          const miniScale = window.innerWidth <= 1000 ? 0.3 : 0.1;
          const scale = 1 - scaleProgress * (1 - miniScale);

          headers.forEach((header) => {
            gsap.set(header, { scale });
          });
        }
      },
    });
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-primary-950 text-accent-500 heading relative w-full justify-center items-center overflow-hidden"
    >
      {/* --------------------------------------------------------------- */}
      {/* about header  */}
      <div
        ref={aboutRef}
        className="about flex flex-col w-full h-screen justify-center items-center overflow-hidden relative p-responsive-lr"
      >
        {/* --------------------------------------------------------------- */}
        {/* image cards */}

        <div
          ref={(el) => {
            if (el) aboutHeadersRef.current[0] = el;
          }}
          className="about-header w-full translate-x-[100%] aspect-[21/4] relative p-responsive-tb "
        >
          <Image
            fill={true}
            src={"about-whoami.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>
        <div
          ref={(el) => {
            if (el) aboutHeadersRef.current[1] = el;
          }}
          className="about-header w-full translate-x-[-100%] aspect-[21/4] relative p-responsive-tb  z-20"
        >
          <Image
            fill={true}
            src={"about-whoami.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>
        <div
          ref={(el) => {
            if (el) aboutHeadersRef.current[2] = el;
          }}
          className="will-change-transform about-header w-full translate-x-[100%] aspect-[21/4] relative p-responsive-tb "
        >
          <Image
            fill={true}
            src={"about-whoami.svg"}
            alt="who-am-i"
            className="object-contain"
          />
        </div>
        {/* --------------------------------------------------------------- */}
      </div>

      {/* --------------------------------------------------------------- */}
      {/* About Text */}
      <div
        ref={aboutTextDivRef}
        className="about-text p-responsive relative w-full h-fit mt-[160svh] mb-96"
      >
        <AnimatedTextLines
          text={aboutData.data}
          withlogo={false}
          className="font-normal tracking-widest animated-about-text text-zinc-300 text-center"
        />
      </div>
      {/* --------------------------------------------------------------- */}
    </section>
  );
}
