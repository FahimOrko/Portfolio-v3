"use client";

import Image from "next/image";
import { ServicesData } from "@/app-v1/_data/data";
import { AnimatedTextLines } from "./AnimatedTextLines";
import { AnimatedHeaderText } from "./AnimatedHeaderText";

interface ServiceCardProps {
  serviceData: ServicesData;
  idx: number;
  getRef: (el: HTMLLIElement | null) => void;
}

export default function ServicesCard({
  serviceData,
  idx,
  getRef,
}: ServiceCardProps) {
  return (
    <li
      ref={getRef}
      className="card mb-4 p-responsive border-t-1 border-accent-500/90 overflow-hidden bg-black"
    >
      {/* --------------------------------------------------------- */}
      {/* Services Header  */}

      <AnimatedHeaderText>
        <div className="flex gap-2 items-center">
          <h2 className="subheading -translate-y-2 text-accent-500/70">{`0${
            idx + 1
          }.`}</h2>
          <h2 className="card-heading text-accent-500">{serviceData.title}</h2>
        </div>
      </AnimatedHeaderText>
      {/* --------------------------------------------------------- */}

      <div className="flex flex-col md:flex-row gap-x-0 md:gap-x-2 gap-y-4 md:gap-y-0 p-responsive-tb items-center">
        {/* --------------------------------------------------------- */}
        {/* Services Text  */}

        <AnimatedTextLines
          text={serviceData.description}
          className="font-normal text-zinc-300 pr-2 md:pr-4 subheading w-full md:w-2/3"
        />

        {/* --------------------------------------------------------- */}
        {/* Services Image  */}

        <div
          className={`relative w-full md:w-1/3 aspect-video ${
            idx % 2 === 0 ? "rotate-[6deg]" : "rotate-[-6deg]"
          }`}
        >
          <Image
            fill
            src={serviceData.image}
            alt={`${serviceData.title} logo`}
            className="object-contain rounded-lg"
          />
        </div>
      </div>

      {/* --------------------------------------------------------- */}
    </li>
  );
}
