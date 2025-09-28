import About from "./_components/About";
import Contact from "./_components/Contact";
import Experience from "./_components/Experience";
import Hero from "./_components/Hero";
import LoadingWrapper from "./_components/_ui/LoadingWrapper";
import Projects from "./_components/Projects";
import data from "./_data/data";
import Services from "./_components/Services";
import { Inter, Roboto_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  display: "swap",
});

export default function page() {
  const heroData = data.heroData;
  const interFontClassName = inter.className;
  const robotoMonoFontClassName = robotoMono.className;

  return (
    <>
      {/* <LoadingWrapper /> */}
      <Hero
        heroData={heroData}
        sansFont={interFontClassName}
        monoFont={robotoMonoFontClassName}
      />
      <About />
      <Services />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
