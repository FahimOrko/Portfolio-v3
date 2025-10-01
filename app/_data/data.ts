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

export interface ServicesData {
  title: string;
  description: string;
  image: string;
}

export interface AboutData {
  data: string;
}

export type Navlinks = string[];

interface Data {
  navlinks: Navlinks;
  socials: Socials[];
  heroData: HeroData;
  services: ServicesData[];
  aboutData: AboutData;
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
      "I help build user-friendly full-stack apps with \n TypeScript | Next.js | Node.js",
  },
  aboutData: {
    data: "I’m Fahim Abrar Orko \nFull-Stack Web Developer \nBased in Finland \nA final year IT student\nI craft user-friendly digital experiences with \nTypeScript | Next.js | Node.js",
  },
  services: [
    {
      title: "Strategy & Planning",
      description: `You get more than code —> you get a growth plan \nBusiness goals translate into clear technical steps \nThe result - scalable solutions that cut costs and position you for long-term success`,
      image: "bookBg.svg",
    },
    {
      title: "Design",
      description: `Design drives first impressions and lasting engagement \nI craft clean, user-centered interfaces tailored to your audience \nYour brand feels stronger, and your product becomes —> easier —> and more enjoyable —> to use`,
      image: "designBg.svg",
    },
    {
      title: "Development",
      description: `Code that grows with you, not against you \nResponsive UIs delight users, while secure APIs power your business \nYour ideas transform into reliable, production-ready applications —> faster and smoother`,
      image: "developBg.svg",
    },
    {
      title: "Architecture",
      description: `Strong foundations prevent expensive rework later \nFrom simple apps to full ecosystems, I design for clarity and scalability \nYou gain a roadmap that ensures your product stays stable as it grows`,
      image: "archiBg.svg",
    },
    {
      title: "Testing & Quality",
      description: `Unreliable software costs —> trust and money \nI apply thorough testing across frontend and backend \nYour users get a smooth, stable experience, and you launch with confidence`,
      image: "testBg.svg",
    },
    {
      title: "Deployment",
      description: `Go live without the headaches \nI handle hosting, optimization, and monitoring end to end \nYour app runs securely, reliably, and scales seamlessly as your audience grows`,
      image: "hostingBg.svg",
    },
  ],
};

export default data;
