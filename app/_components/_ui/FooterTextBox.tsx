import data from "@/app/_data/data";
import { TextReveal } from "./TextReveal";

export const FooterTextBox = () => {
  const footerData = data.footerData;
  return (
    <div className="flex flex-col gap-2 md:gap-4 ">
      <TextReveal
        stagger={0.1}
        type={"lines"}
        delay={0}
        animateOnScroll={true}
        mask={true}
      >
        <h1 className="footer-text text-center font-bold tracking-wider p-responsive-small ">
          {footerData[0]}
        </h1>
        <h1 className="footer-text text-center font-bold tracking-wider p-responsive-small ">
          {footerData[1]}
        </h1>
        <h1 className="footer-text text-center font-bold tracking-wider p-responsive-small ">
          {footerData[2]}
        </h1>
      </TextReveal>
    </div>
  );
};
