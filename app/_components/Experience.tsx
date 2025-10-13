"use client";

import { useEffect, useState } from "react";
import { ExperienceItem } from "../_data/data";
import Timeline from "./_ui/Timeline";
import TimelineMobile from "./_ui/TimelineMobile";

interface ExperienceProps {
  expData: ExperienceItem[];
}

export default function Experience({ expData }: ExperienceProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1000);
    };

    handleResize(); // check on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="experience"
      className="min-h-fit bg-primary-950 mt-[10dvh] mb-[60dvh] overflow-hidden"
    >
      {isMobile ? (
        <TimelineMobile expData={expData} />
      ) : (
        <Timeline expData={expData} />
      )}
    </section>
  );
}
