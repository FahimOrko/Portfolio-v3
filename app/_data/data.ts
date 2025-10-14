export interface Socials {
  name: string;
  href: string;
}

export interface AboutData {
  data: string;
}

export type FooterData = string[];

export interface Project {
  id: number;
  title: string;
  description: string[];
  tech: string[];
  image?: string[];
  links: {
    demo?: string;
    docs?: string;
  };
}

export interface ExperienceItem {
  time: string;
  title: string;
  description: string | string[];
  mobileDesc: string;
  outerLinks?: string[];
  image?: string;
}

export type Navlinks = string[];

interface TechItem {
  name: string;
  logo: string;
}

export interface TechStack {
  frontend: TechItem[];
  backend: TechItem[];
  programming: TechItem[];
  testing: TechItem[];
  versionControl: TechItem[];
  other: TechItem[];
}

interface Data {
  navlinks: Navlinks;
  socials: Socials[];
  aboutData: AboutData;
  projects: Project[];
  experience: ExperienceItem[];
  footerData: FooterData;
  techStack: TechStack;
}

const data: Data = {
  navlinks: ["home", "about", "experience", "projects", "contact"],

  socials: [
    {
      name: "Linkedin",
      href: "https://www.linkedin.com/in/fahim-abrar-orko-2a211524a/",
    },
    { name: "Github", href: "https://github.com/FahimOrko" },
    { name: "Email", href: "mailto:fahimorko4122@gmail.com" },
    { name: "CV", href: "fahim-orko-full-stack-developer.pdf" },
  ],

  techStack: {
    frontend: [
      { name: "React.js", logo: "/logos/react.svg" },
      { name: "Next.js", logo: "/logos/next.svg" },
      { name: "Redux", logo: "/logos/redux.svg" },
      { name: "TanStack Query", logo: "/logos/tanstack.svg" },
      { name: "Tailwind CSS", logo: "/logos/tailwind.svg" },
      { name: "GSAP", logo: "/logos/gsap.svg" },
      { name: "Responsive Web Design", logo: "/logos/webDesign.svg" },
    ],
    backend: [
      {
        name: "Node.js",
        logo: "/logos/node.svg",
      },
      {
        name: "Express.js",
        logo: "/logos/express.svg",
      },
      {
        name: "MongoDB",
        logo: "/logos/mongodb.svg",
      },
      {
        name: "Mongoose",
        logo: "/logos/mongodb.svg",
      },
      {
        name: "SQL",
        logo: "/logos/sql.svg",
      },
      {
        name: "RESTful APIs",
        logo: "/logos/restapi.svg",
      },
      {
        name: "GraphQL",
        logo: "/logos/graphql.svg",
      },
      {
        name: "WebSockets",
        logo: "/logos/socket.svg",
      },
    ],
    programming: [
      { name: "JavaScript", logo: "/logos/js.svg" },
      { name: "TypeScript", logo: "/logos/ts.svg" },

      { name: "Python", logo: "/logos/python.svg" },
    ],
    testing: [
      { name: "Test-Driven Development (TDD)", logo: "/logos/test.svg" },
      { name: "Cypress", logo: "/logos/cypress.svg" },
      { name: "Jest", logo: "/logos/jest.svg" },
    ],
    versionControl: [
      { name: "GitHub", logo: "/logos/git.svg" },
      { name: "GitHub Actions", logo: "/logos/gitactions.svg" },
      { name: "Docker", logo: "/logos/docker.svg" },
      { name: "Agile/Scrum", logo: "/logos/agile.svg" },
      { name: "CI/CD", logo: "/logos/cicd.svg" },
    ],
    other: [
      { name: "API Integration", logo: "/logos/apiintri.svg" },
      { name: "Cloud Deployment", logo: "/logos/cloud.svg" },
      { name: "Cross-Browser Compatibility", logo: "/logos/crossbrowser.svg" },
    ],
  },

  aboutData: {
    data: `Hi! I'm Fahim Abrar Orko 👋
A full-stack developer and final-year IT student based in Finland.
I love turning ideas into clean, fast, and meaningful digital experiences, with a growing focus on building intuitive front-end interfaces.`,
  },

  projects: [
    {
      id: 1,
      title: "The Blue Oasis",
      description: [
        "Blue Oasis is a concept cabin booking website designed to make finding your next getaway simple and stress free. You can browse cozy cabins, check their real-time availability, and book your stay all in one smooth flow.",
        "The site is built with Next.js, Tailwind CSS, Supabase, and NextAuth, making it fast, secure, and easy to use. Just log in with your Google account, pick the dates you want, and confirm your booking. From your personal dashboard, you can manage everything, edit or cancel your stay, update your profile, and more, all in one place",
        "Since this is a concept project, it’s still in development. Thus, Google login is restricted to only some test users, but if you’d like to try it out, just reach out and I’ll give you access. The project code is also in a private repository for now",
      ],
      tech: ["Next.js", "NextAuth", "Supabase", "Tailwind CSS"],
      links: {
        demo: "https://the-blue-oasis-lovat.vercel.app/",
      },
      image: [
        "/projects/blue-oasis/blue-oasis-01.jpg",
        // "/projects/blue-oasis/blue-oasis-02.jpg",
        "/projects/blue-oasis/blue-oasis-03.jpg",
        // "/projects/blue-oasis/blue-oasis-04.jpg",
        // "/projects/blue-oasis/blue-oasis-05.jpg",
        "/projects/blue-oasis/blue-oasis-06.jpg",
        "/projects/blue-oasis/blue-oasis-07.jpg",
        // "/projects/blue-oasis/blue-oasis-08.jpg",
      ],
    },
    {
      id: 0,
      title: "TrackFinn",
      description: [
        "TrackFinn is a real-time train tracker that lets you follow trains running across Finland all on an interactive live map. Whether you're planning a trip or just curious, you can see exactly where trains are and what they're up to.",
        "Looking for a specific train? Just type in its number, type, or departure date, and you’ll get real-time details like its current location and status, updated as it moves.",
        "The site is built with React, Tailwind CSS, React Router, React Query, Mapbox GL JS, and Framer Motion to keep everything fast, smooth, and easy to use. The data displayed on the website is fetched from Digistart’s official train data using GraphQL queries",
      ],
      tech: [
        "React",
        "Tailwind CSS",
        "React Router",
        "React Query",
        "Formik",
        "Yup",
        "Mapbox GL JS",
        "Vite",
        "Framer Motion",
      ],
      links: {
        demo: "https://track-finn.vercel.app/",
        docs: "https://github.com/FahimOrko/TrackFinn",
      },
      image: [
        "/projects/track-finn/track-finn-01.jpg",
        // "/projects/track-finn/track-finn-02.jpg",
        "/projects/track-finn/track-finn-03.jpg",
        "/projects/track-finn/track-finn-05.jpg",
        "/projects/track-finn/track-finn-04.jpg",
      ],
    },
  ],

  experience: [
    {
      time: "2020",
      title: "Graduated from high school",
      description:
        "Graduated from high school and took my first step toward building a career in tech",
      mobileDesc: "Graduated from high school and took my first step toward ",
      image: "",
    },
    {
      time: "2021 – 2022",
      title: "Started my BSc in IT at Brac University",
      mobileDesc:
        "Started my BSc in IT at Brac University where I wrote my first lines of code",
      description:
        "Started my BSc in IT at Brac University, where I wrote my first lines of code and instantly fell in love with programming and the deeper I went, the more fascinated I became",
      image: "",
    },
    {
      time: "Aug 2022",
      title: "Accepted to Centria UAS",
      mobileDesc: "Got accepted to Centria UAS and started studying here",
      description:
        "While studying in BRAC, I applied for the Finnish UAS exam and got an offer from Centria University of Applied Sciences. I accepted it and decided to start a new chapter of my life and career here",
      image: "",
    },
    {
      time: "Jun 2023",
      title: "Moved to Finland",
      mobileDesc:
        "Finally moved to Finland a bit later beacuse of the COVID situation",
      description:
        "After almost a year, I finally moved to Finland. The visa process took longer than expected because of the COVID situation",
      image: "",
    },
    {
      time: "Apr 2024",
      title: "Development Jam | Front-End Team Lead",
      mobileDesc:
        "Led the front-end team at Development Jam, where our international team built a fully working app together in just six weeks, more info in my CV",
      description:
        "While studying at Centria, I found an event called Development Jam and decided to join. It turned out to be an amazing experience, our five-member international team had six weeks to build a working app, and we actually pulled it off. I was the front-end team lead, so I focused on designing and building the user interface. You can find more details about the project on my CV",
      image: "",
    },
    {
      time: "Oct 2024 – Jan 2025",
      title: "Software Development Intern | BrainBites AI",
      mobileDesc:
        "Did my internship at BrainBites AI, where I migrated core components to React, built a web scraper with Slack integration, and collaborated with the CTO on scalable features",
      description: [
        "I started my first internship, and it was a great learning experience that showed me how real-world development differs from personal projects",
        "My main tasks included",
        "Migrating core components from Vue.js to React with TypeScript, Building a web scraper with Slack integration, Testing workflows, Collaborating with the CTO to deliver reliable, scalable features",
        "Learn more here",
      ],
      outerLinks: [
        "https://blog.herizon.io/talent-stories-fahim-orko-brainbites/",
      ],
      image: "",
    },
    {
      time: "Present",
      title: "Finishing up my studies Centria UAS",
      mobileDesc: "Finally finishing up my studies Centria UAS",
      description:
        "Now I’m finishing up my studies Centria UAS, honing my skills, exploring full-stack development, and working on personal projects that make a real difference",
      image: "",
    },
  ],

  footerData: [
    "Got a big idea💡or just want to say hi?✋",
    "I’d love to hear your story 📔",
    "Let’s grab a coffee ☕ and talk 🗣️",
  ],
};

export default data;
