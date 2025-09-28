export interface Socials {
  name: string;
  href: string;
}

export interface HeroData {
  name: string;
  title: string;
  aboutText: string;
  location: string;
}

export type Navlinks = string[];

interface Data {
  navlinks: Navlinks;
  socials: Socials[];
  heroData: HeroData;
}

const data: Data = {
  navlinks: ["home", "about", "services", "experience", "projects", "contact"],
  socials: [
    { name: "Github", href: "https://github.com/FahimOrko" },
    {
      name: "Linkedin",
      href: "https://www.linkedin.com/in/fahim-abrar-orko-2a211524a/",
    },
  ],

  heroData: {
    name: "Fahim Orko",
    title: "Full-Stack Web Developer",
    location: "Kokkola, Finland",
    aboutText:
      "I help building user-friendly full-stack apps with \n TypeScript | Next.js | Node.js",
  },
};

export default data;
