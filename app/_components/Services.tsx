"use client";

import { ServicesData } from "../_data/data";
import { useGSAP } from "@gsap/react";
import ServicesCard from "./_ui/ServicesCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { AnimatedHeaderText } from "./_ui/AnimatedHeaderText";

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  servicesData: ServicesData[];
}

export default function Services({ servicesData }: ServicesProps) {
  const isDeskstop = useMediaQuery({ minWidth: "48rem" });
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLSpanElement[]>([]);

  useGSAP(() => {
    const lastCard = cardRef.current[cardRef.current.length - 1];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        endTrigger: lastCard,
        end: "bottom 75%",
        pinSpacing: false,
        scrub: true,
        pin: true,
      },
    });

    // stagger all cards
    tl.to(cardRef.current.slice(0, -1), {
      height: isDeskstop ? 90 : 60,
      stagger: 0.5,
      duration: 1,
      ease: "power3.in",
    });
  }, []);

  return (
    <section
      id="services"
      className="h-fit w-full overflow-hidden select-none cards-wrapper mb-96"
      ref={sectionRef}
    >
      {/* --------------------------------------------------------- */}

      <h1 className="text-accent-500 p-responsive section-heading border-t-2 border-b-2 border-accent-500/90">
        <AnimatedHeaderText>Here’s how I can help you</AnimatedHeaderText>
      </h1>

      {/* --------------------------------------------------------- */}
      <ul className=" bg-black/60">
        {servicesData.map((serviceData, idx) => (
          <ServicesCard
            serviceData={serviceData}
            idx={idx}
            key={idx}
            getRef={(el) => {
              if (el) cardRef.current[idx] = el;
            }}
          />
        ))}
      </ul>
    </section>
  );
}
