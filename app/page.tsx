import About from "./_components/About";
import Contact from "./_components/Contact";
import Experience from "./_components/Experience";
import Hero from "./_components/Hero";
import LoadingWrapper from "./_components/_ui/LoadingWrapper";
import Projects from "./_components/Projects";
import data from "./_data/data";
import Services from "./_components/Services";
import { Inter, Roboto_Mono } from "next/font/google";
import ReactLenis from "lenis/react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  display: "swap",
});

export default function page() {
  // fonts
  const interFontClassName = inter.className;
  const robotoMonoFontClassName = robotoMono.className;

  // data
  const heroData = data.heroData;
  const servicesData = data.services;
  const aboutData = data.aboutData;

  return (
    <>
      <ReactLenis root />
      {/* <LoadingWrapper /> */}

      <Hero
        heroData={heroData}
        sansFont={interFontClassName}
        monoFont={robotoMonoFontClassName}
      />
      <About aboutData={aboutData} />
      <Services servicesData={servicesData} />

      <Experience />

      <Projects />
      <Contact />
    </>
  );
}
