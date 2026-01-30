"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useRef } from "react";
import { AboutData } from "../_data/data";
import { AnimatedMaskedBoxes } from "./_ui/AnimatedMaskedBoxes";
import { TextReveal } from "./_ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  aboutData?: AboutData;
}

export default function About({ aboutData }: AboutProps) {
  const aboutTextDivRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const aboutHeadersRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    if (!aboutRef.current) return;

    // creating a context for  the container
    const ctx = gsap.context(() => {
      // First trigger
      ScrollTrigger.create({
        trigger: aboutRef.current,
        start: "top bottom",
        end: "top top",
        scrub: 1,
        onUpdate: (self) => {
          const headers = aboutHeadersRef.current;
          gsap.set(headers[0], {
            x: `${100 - self.progress * 100}%`,
            ease: "power1",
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

      // Second trigger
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
    }, aboutRef); // scope to container

    // cleanup/revert
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-primary-950 heading relative w-full justify-center items-center overflow-hidden mt-[40dvh]"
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
          className="about-header w-full translate-x-[100%] aspect-[21/4] relative p-responsive-tb z-50"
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
        className="big-card-text-v2 flex flex-col text-center items-center p-responsive relative w-full h-fit mt-[155svh] mb-96 text-stone-300 font-medium leading-tight"
      >
        <TextReveal
          stagger={0.06}
          type={"words"}
          delay={0}
          animateOnScroll={true}
          mask={true}
        >
          <p className="mask-nothing-inside p-responsive-lr p-responsive-tb-small">
            Hi! I’m Fahim Abrar Orko 👋
          </p>
          <p className="mask-nothing-inside p-responsive-lr p-responsive-tb">
            A{" "}
            <span className=" inline-block text-stone-500 font-semibold">
              {" "}
              Software developer
            </span>{" "}
            &{" "}
            <span className="inline-block text-stone-500 font-semibold">
              {" "}
              final year{" "}
            </span>{" "}
            IT student
          </p>
        </TextReveal>
        <AnimatedMaskedBoxes className="rotate-1 translate-y-3">
          Based in Finland
        </AnimatedMaskedBoxes>
        <div className="mask-nothing-inside p-responsive-lr p-responsive-tb m-responsive-t">
          <TextReveal
            stagger={0.06}
            type={"words"}
            delay={0}
            animateOnScroll={true}
            mask={true}
          >
            <p>
              Over the years, I’ve worked across both frontend and backend
              development, but what excites me the most is creating
            </p>
          </TextReveal>
        </div>
        <div className="flex flex-col md:flex-row">
          <AnimatedMaskedBoxes className="rotate-3 -translate-x-2">
            Clean
          </AnimatedMaskedBoxes>
          <AnimatedMaskedBoxes className="rotate-0.5">
            Intuitive
          </AnimatedMaskedBoxes>
          <AnimatedMaskedBoxes className="rotate-3 translate-x-2">
            Impactful
          </AnimatedMaskedBoxes>
        </div>
        <div className="mask-nothing-inside p-responsive-lr p-responsive-tb m-responsive-t tracking-wide">
          <TextReveal
            stagger={0.04}
            type={"words"}
            delay={0}
            animateOnScroll={true}
            mask={true}
          >
            <p>
              user experiences in the{" "}
              <span className="text-stone-500 font-semibold relative">
                Front-End{" "}
                <span className="text-sm md:text-lg absolute right-0 top-0 -translate-y-[50%] translate-x-[20%]">
                  (till now)
                </span>
              </span>
              {". "}I love taking ideas from concept turning them into reality &
              build interfaces that not only work well but feel{" "}
              <span className="text-stone-500 font-semibold">smooth,</span>{" "}
              <span className="text-stone-500 font-semibold">fast</span> and{" "}
              <span className="text-stone-500 font-semibold">meaningful </span>
              to users. Though lately, my focus has been shifting toward{" "}
              <span className="text-stone-500 font-semibold">
                Backend Development
              </span>
              , where I'm working closer to the system’s core.
            </p>
          </TextReveal>
        </div>
      </div>
      {/* --------------------------------------------------------------- */}
    </section>
  );
}
