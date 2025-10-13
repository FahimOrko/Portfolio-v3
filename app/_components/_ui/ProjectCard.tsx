"use client";

import { Project } from "@/app/_data/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useState } from "react";
import { OutsideLinksButton } from "./OutsideLinksButton";
import Image from "next/image";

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
          <div className="p-responsive text-stone-300 w-full h-fit z-10 relative transition-all duration-700 md:group-hover:text-primary-900">
            {/* header text  */}
            <h1
              className={`${font} project-header-text tracking-wide leading-tight uppercase`}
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
          {/* description text  */}
          {project.description.map((text, idx) => (
            <p
              key={idx}
              className="project-body-text 3xl:pb-12 font-light tracking-wider"
            >
              {text}
            </p>
          ))}

          {/* buttons  */}
          <div className="flex gap-4 md:gap-8 w-full items-center justify-center m-responsive-tb-small">
            {project.links?.docs && (
              <OutsideLinksButton
                href={`${project.links?.docs}`}
                projectCard={true}
                className=""
              >
                Read more
              </OutsideLinksButton>
            )}

            {project.links?.demo && (
              <OutsideLinksButton
                href={`${project.links?.demo}`}
                projectCard={true}
                className=""
              >
                Live Demo
              </OutsideLinksButton>
            )}
          </div>
          {/* images  */}
          <div className="flex flex-wrap gap-8 md:gap-16 items-center justify-center">
            {project.image?.map((href, idx) => {
              return (
                <div
                  key={idx}
                  className="relative aspect-video w-full md:w-[44%] rounded-3xl"
                >
                  <Image
                    fill={true}
                    src={href}
                    alt={project.title + " image"}
                    className="object-cover object-center text-stone-300 bg-red-800/10 rounded-3xl md:zoomable-image"
                  />
                </div>
              );
            })}
          </div>

          <button
            onClick={toggleDescription}
            className="mask-nothing-inside nav p-responsive-lr p-responsibe-tb glow-stone-text-dark text-stone-300 hover:text-stone-500 p-responsive-lr p-responsive-tb-small-v2 bg-stone-800 rounded-full border-stone-400 border-1 w-fit h-fit mx-auto duration-300 transition-all hover:scale-[110%] hover:translate-x-[4%] hover:translate-y-[4%] cursor-pointer"
          >
            X
          </button>
        </div>
      </div>
    </div>
  );
};
