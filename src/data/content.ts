export type NavLink = { label: string; href: string };
export type Job = {
  company: string;
  role: string;
  dates: string;
  summary: string;
};
export type Tech = "TypeScript" | "React" | "Tailwind CSS" | "Astro" | "Vue" | "Nuxt" | "Laravel";
export type Project = {
  title: string;
  description: string;
  href?: string;
  stack: Tech[];
  archived?: boolean;
};

export const intro =
  "Fullstack web developer in Doha, Qatar, specializing in the frontend. I build web apps and sites with Vue, React and Astro, backed by Laravel and Firebase.";

export const site = {
  name: "Clark Kenneth C. Tolosa",
  jobTitle: "Fullstack Web Developer",
  locality: "Doha",
  country: "QA",
  description: intro,
};

export const sections: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export const linkGroups: { label: string; links: NavLink[] }[] = [
  {
    label: "Socials",
    links: [
      { label: "GitHub", href: "https://github.com/clakr" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/clark-tolosa/" },
    ],
  },
  {
    label: "Contact",
    links: [{ label: "Email", href: "mailto:clarktolosa@gmail.com" }],
  },
];

export const experience: Job[] = [
  {
    company: "M&M Marketing Agency",
    role: "Web Developer",
    dates: "2026",
    summary:
      "Built three custom-theme WordPress sites for automotive clients, maintained eight more, cut SEO technical issues by 91% and pushed two sites to 90+ Lighthouse scores.",
  },
  {
    company: "Marketing Master IO",
    role: "Fullstack Web Developer",
    dates: "2024–2026",
    summary:
      "Built iRealtee's public Astro site — property search, agent portfolios, white-label branding and SEO — plus its LMS, analytics and secure lead capture.",
  },
  {
    company: "adish International Corporation",
    role: "Fullstack Web Developer",
    dates: "2023–2024",
    summary:
      "Built Coco Chaport's LINE bot flows, counselor console and Laravel API; after a promotion, also led the frontend team through code reviews, mentoring and coding guidelines.",
  },
];

export const projects: Project[] = [
  {
    title: "Buckit",
    href: "https://github.com/clakr/buckit-v3",
    description:
      "Personal finance tracker — accounts, savings buckets, debts and goals — with saved templates that record income, savings and debt payments in one step.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
  },
  {
    title: "iRealtee",
    href: "https://irealtee.com",
    description:
      "Real estate platform's public site — property search, agent portfolios and white-label branding for each brokerage — built in Astro and Vue.",
    stack: ["TypeScript", "Astro", "Vue"],
  },
  {
    title: "Coco Chaport",
    description:
      "LINE-integrated chat platform where Japanese students report bullying to a bot and get handed to counselors in a real-time operator console.",
    stack: ["Nuxt", "Vue", "Laravel"],
  },
  {
    title: "Frontend Mentor Projects",
    href: "https://fm-projects.clarktolosa.workers.dev",
    description:
      "Index of the 39 challenges I've completed on frontendmentor.io, each with links to its live site, repository and challenge page.",
    stack: ["TypeScript", "Astro", "Tailwind CSS"],
    archived: true,
  },
];
