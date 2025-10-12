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
  links?: {
    demo?: string;
    docs?: string;
  };
}

export interface ExperienceItem {
  time: string;
  title: string;
  description: string;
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
        "Blue Oasis is a cabin booking website designed to make finding your next getaway simple and stress free. You can browse cozy cabins, check their real-time availability, and book your stay all in one smooth flow.",
        "The site is built with Next.js, Tailwind CSS, Supabase, and NextAuth, giving it a modern, secure, and fast foundation. Once you log in, you can pick available dates, confirm your booking, and manage everything from your personal dashboard.",
        "This is a demo project, so there’s no payment system yet, and Google login is restricted but if you’d like to try it out, just reach out and I’ll give you access. The project code is currently private.",
      ],
      tech: ["Next.js", "NextAuth", "Supabase", "Tailwind CSS"],
      links: {
        demo: "https://the-blue-oasis-lovat.vercel.app/",
      },
    },
    {
      id: 0,
      title: "TrackFinn",
      description: [
        "TrackFinn is a real-time train tracker that lets you follow trains running across Finland all on an interactive live map. Whether you're planning a trip or just curious, you can see exactly where trains are and what they're up to.",
        "Looking for a specific train? Just type in its number, type, or departure date, and you’ll get real-time details like its current location and status, updated as it moves.",
        "The site is built with React, Tailwind CSS, React Router, React Query, Mapbox GL JS, and Framer Motion to keep everything fast, smooth, and easy to use.",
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
    },
  ],

  experience: [
    {
      time: "2020",
      title: "High School Graduation",
      description:
        "Completed high school and took the first step toward a career in tech, curious about programming and problem-solving",
      image: "",
    },
    {
      time: "2021 – 2022",
      title: "BRAC University, Bangladesh",
      description:
        "Started my IT studies at BRAC University, building a solid foundation in programming, web development, and software engineering principles",
      image: "",
    },
    {
      time: "Aug 2022",
      title: "Accepted to Centria UAS",
      description:
        "Received an offer from Centria University of Applied Sciences in Finland and decided to transfer, aiming to explore new opportunities and experiences abroad",
      image: "",
    },
    {
      time: "Jun 2023",
      title: "Moved to Finland",
      description:
        "Relocated to Finland to continue my studies, embracing a new culture and environment while diving deeper into software development",
      image: "",
    },
    {
      time: "Apr 2024",
      title: "Development Jam | Front-End Team Lead",
      description:
        "Led a 5-member international team to build a disaster-response platform, delivering an MVP in 6 weeks with API integrations, optimized routing, and interactive earthquake simulations",
      image: "",
    },
    {
      time: "Oct 2024 – Jan 2025",
      title: "Software Development Intern | BrainBites AI",
      description:
        "Gained real-world experience by migrating core components from Vue.js to React + TypeScript, building a web scraper with Slack integration, performing workflow testing, and collaborating with the CTO to deliver reliable, scalable features",
      image: "",
    },
    {
      time: "Present",
      title: "Finishing My Studies",
      description:
        "Currently wrapping up my IT degree at Centria UAS, sharpening my skills, exploring full-stack development, and working on personal projects that push me to build intuitive and impactful experiences",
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
