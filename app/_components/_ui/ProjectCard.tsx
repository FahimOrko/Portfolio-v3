"use client";

import { Project } from "@/app/_data/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

interface ProjectCardCardProps {
  project: Project;
  font: string;
}

gsap.registerPlugin(ScrollTrigger);

export const ProjectCard = ({ project, font }: ProjectCardCardProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    if (window.innerWidth < 1200 || !overlayRef.current) return;
    gsap.killTweensOf(overlayRef.current);
    gsap.fromTo(
      overlayRef.current,
      { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        duration: 0.3,
        ease: "expo.inOut",
      }
    );
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 1200 || !overlayRef.current) return;
    gsap.killTweensOf(overlayRef.current);
    gsap.to(overlayRef.current, {
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      duration: 0.5,
      ease: "expo.inOut",
    });
  };

  const toggleDescription = () => {
    if (!descRef.current) return;
    const content = descRef.current;

    if (!isOpen) {
      gsap.fromTo(
        content,
        { height: 0, autoAlpha: 0 },
        {
          height: content.scrollHeight + 20,
          autoAlpha: 1,
          duration: 0.6,
          ease: "power2.out",
        }
      );
    } else {
      gsap.to(content, {
        height: 0,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power2.in",
      });
    }

    setIsOpen((prev) => !prev);
  };

  useGSAP(() => {
    if (descRef.current)
      gsap.set(descRef.current, { height: 0, opacity: 0, overflow: "hidden" });

    if (!cardRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top bottom",
        end: "top center",
        once: true,
      },
    });

    tl.from(cardRef.current, {
      duration: 1,
      yPercent: 100,
      scale: 0.9,
      autoAlpha: 0,
      ease: "power3.inOut",
    });

    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);

  return (
    <div ref={cardRef} className="w-full h-fit overflow-hidden">
      <div className="flex flex-col">
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={toggleDescription}
          className="relative group cursor-pointer"
        >
          {/* Overlay */}
          <div
            ref={overlayRef}
            className="absolute inset-0 hidden md:block bg-stone-300 pointer-events-none z-0"
            style={{
              clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            }}
          />

          {/* Text content */}
          <div className="p-responsive text-stone-300 w-full h-fit z-10 relative transition-all duration-700 md:group-hover:px-10 md:group-hover:text-primary-900">
            <h1
              className={`${font} big-card-text-v2 tracking-wide leading-tight uppercase`}
            >
              {project.title}
            </h1>
            <div className="h-0.5 md:h-1 bg-stone-300 w-full" />

            {/* teachstack */}
            <div className="flex flex-wrap mt-2 md:mt-4 gap-y-2 md:gap-y-3">
              {project.tech.map((tech, idx) => (
                <div key={idx} className="flex">
                  <h3 className="text-nowrap font-semibold shadow-2xl text-stone-400 md:group-hover:text-black duration-300 transition-all tracking-wide p-responsive-lr-small-v2 body-text-2">
                    {tech}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div
          ref={descRef}
          className="flex flex-col text-stone-200 gap-6 p-responsive-lr p-responsive-tb-small mx-2 md:mx-4 overflow-hidden"
        >
          {project.description.map((text, idx) => (
            <p key={idx} className="body-text">
              {text}
            </p>
          ))}

          <div className="flex gap-4 md:gap-8">
            {project.links?.docs && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                className=" hover:bg-stone-200 text-primary-900 cursor-pointer duration-400 transition-all leading-loose tracking-wider body-text rounded-md bg-stone-400 w-fit p-responsive-lr"
                href={`${project.links?.docs}`}
              >
                Read more
              </Link>
            )}
            {project.links?.demo && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                className=" hover:bg-stone-200 text-primary-900 cursor-pointer duration-200 transition-all leading-loose tracking-wider body-text rounded-md bg-stone-400 w-fit p-responsive-lr"
                href={`${project.links?.demo}`}
              >
                Live demo
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
