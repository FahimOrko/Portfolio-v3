import { ExperienceItem } from "../_data/data";
import Timeline from "./_ui/Timeline";

interface ExperienceProps {
  expData: ExperienceItem[];
}

export default function Experience({ expData }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="min-h-fit bg-primary-950 mt-[10dvh] mb-[60dvh] overflow-hidden"
    >
      <Timeline expData={expData} />
    </section>
  );
}
