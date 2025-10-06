"use client";

import { useRef } from "react";
import { Project } from "../_data/data";
import { ProjectCard } from "./_ui/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

interface ProjectsProps {
  projects: Project[];
  barlowCondensedClassname: string;
}

export default function Projects({
  projects,
  barlowCondensedClassname,
}: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden py-40 bg-primary-950"
    >
      <div className="flex flex-col w-full min-h-screen justify-center">
        {projects.map((project, idx) => {
          return (
            <ProjectCard
              key={idx}
              project={project}
              font={barlowCondensedClassname}
            />
          );
        })}
      </div>
    </section>
  );
}
