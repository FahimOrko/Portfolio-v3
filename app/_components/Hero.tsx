import { HeroData } from "@/app/_data/data";
import HeroText from "./_ui/HeroText";

interface HeroProps {
  heroData: HeroData;
  sansFont: string;
  monoFont: string;
}

export default function Hero({ heroData, sansFont, monoFont }: HeroProps) {
  return (
    <section
      id="hero"
      style={{ backgroundImage: "var(--gradient-black-radial-bottom)" }}
      className="relative h-[70dvh] md:min-h-screen w-full z-0 select-none"
    >
      <div className="absolute inset-0 z-10 h-full w-full bg-black/40 blur-3xl" />
      <div className="absolute inset-0 z-20 h-[40dvh] md:h-full w-full overflow-hidden leading-none px-8 lg:px-10">
        <div className="h-full w-full flex flex-col p-responsive  gap-4 items-start justify-center">
          <HeroText text={"Designer"} font={sansFont} />
          <HeroText text={"Developer"} font={sansFont} />
        </div>
      </div>
    </section>
  );
}
