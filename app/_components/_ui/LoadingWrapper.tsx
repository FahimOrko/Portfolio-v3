"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function LoadingWrapper() {
  const loadingWrapper = useRef<HTMLDivElement>(null);
  const loadingWrapperContainer = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(
      ".loading-wrapper-container-box",
      {
        scale: 0,
        y: 60,
        duration: 1,
        rotate: 360,
        delay: 0.2,
        yoyo: true,
        repeat: 1,
        stagger: {
          amount: 1,
          from: "end",
        },
      },
      0
    );

    tl.to(loadingWrapperContainer.current, {
      rotate: "-380",
      scale: 0,
      duration: 0.8,
      opacity: 0,
    });

    tl.to(loadingWrapper.current, {
      duration: 0.8,
      scale: 1.2,
      opacity: 0,
      autoAlpha: 0,
      y: "10%",
      ease: "power4.Out",
    });
  }, []);

  return (
    <div
      ref={loadingWrapper}
      className="fixed inset-0 h-screen flex items-center justify-center z-50"
      style={{ backgroundImage: "var(--gradient-black-radial-top)" }}
    >
      <div
        ref={loadingWrapperContainer}
        className=" rotate-45 w-24 grid gap-x-1 gap-y-1 items-center  grid-cols-3 "
      >
        {Array.from({ length: 9 }).map((_, i) => {
          return (
            <div
              key={i}
              style={{ backgroundImage: "var(--gradient-accent-1)" }}
              className="loading-wrapper-container-box w-7 h-7  rounded-sm drop-shadow-accent-950 drop-shadow-xl"
            />
          );
        })}
      </div>
    </div>
  );
}
