import Image from "next/image";
import OpenToWork from "./OpenToWork";
import { TextReveal } from "./TextReveal";

const FooterImageBox = () => {
  return (
    <div className="p-responsive mask-nothing-inside">
      <TextReveal
        stagger={0.1}
        type={"lines"}
        delay={0}
        animateOnScroll={true}
        mask={false}
      >
        <div className="flex flex-col md:flex-col-reverse gap-4 text-center items-center justify-center">
          <OpenToWork />
          <div className="relative w-36 h-36 md:w-64 md:h-64 rounded-full">
            <Image
              fill={true}
              src={"profile-pic-footer.svg"}
              alt="profile-pic"
              className="object-cover rounded-full object-bottom text-stone-300 bg-red-800/10"
            />
          </div>
        </div>
      </TextReveal>
    </div>
  );
};

export default FooterImageBox;
