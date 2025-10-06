import { Barlow_Condensed } from "next/font/google";
import About from "./_components/About";
import Contact from "./_components/Contact";
import Experience from "./_components/Experience";
import Projects from "./_components/Projects";
import data from "./_data/data";
import Hero from "./_components/Hero";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

export default function page() {
  // fonts
  const barlowCondensedClassname = barlowCondensed.className;

  // data
  const projects = data.projects;
  const exp = data.experience;

  return (
    <>
      {/* <Hero />
      <About /> */}
      {/* <Projects
        barlowCondensedClassname={barlowCondensedClassname}
        projects={projects}
      /> */}
      <Experience expData={exp} />
      <Contact />
    </>
  );
}
