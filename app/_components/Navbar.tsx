import { Socials } from "../_data/data";
import { OutsideLinksButton } from "./_ui/OutsideLinksButton";

interface NavbarProps {
  socials: Socials[];
}

const Navbar = ({ socials }: NavbarProps) => {
  return (
    <nav className="fixed select-none  bg-black/20 backdrop-blur-2xl z-50 flex justify-end w-full h-fit p-responsive gap-x-2 md:gap-x-4 overflow-hidden">
      <OutsideLinksButton href={socials[0].href} isNav={true} className="">
        {socials[0].name}
      </OutsideLinksButton>
      <OutsideLinksButton href={socials[1].href} isNav={true} className="">
        {socials[1].name}
      </OutsideLinksButton>
      <OutsideLinksButton href={socials[2].href} isNav={true} className="">
        {socials[2].name}
      </OutsideLinksButton>
      <OutsideLinksButton
        href={socials[3].href}
        download={true}
        isNav={true}
        className=""
      >
        {socials[3].name}
      </OutsideLinksButton>
    </nav>
  );
};

export default Navbar;
