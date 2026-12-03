export type NavLink = { label: string; href: string };
export type Job = {
  company: string;
  role: string;
  dates: string;
  summary: string;
};
export type Project = { title: string; description: string; href?: string };

export const site = {
  name: "Name Surname",
  title: "ckt.fyi",
  description: "Personal portfolio — placeholder description.",
};

export const sections: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export const socials: NavLink[] = [
  { label: "Social 1", href: "#" },
  { label: "Social 2", href: "#" },
  { label: "Social 3", href: "#" },
];

export const intro =
  "Placeholder intro. One or two short sentences about who you are and what you do go here.";

export const experience: Job[] = [
  {
    company: "M&M Marketing Agency",
    role: "Web Developer",
    dates: "2026",
    summary:
      "Built custom WordPress themes for automotive clients, maintained eight client sites, and tuned performance to 90+ Lighthouse scores.",
  },
  {
    company: "Marketing Master IO",
    role: "Fullstack Web Developer",
    dates: "2024–2026",
    summary:
      "Built a real estate CRM in Vue, Astro, PHP and Firebase, from secure lead capture to white-label, SEO-ready property pages.",
  },
  {
    company: "adish International Corporation",
    role: "Lead Frontend Developer",
    dates: "2023–2024",
    summary:
      "Joined as a fullstack developer, then led the frontend team through code reviews, mentoring, coding guidelines and shared components.",
  },
];

export const projects: Project[] = [
  {
    title: "Buckit",
    href: "https://github.com/clakr/buckit-v3",
    description:
      "Personal finance tracker — accounts, savings buckets, debts and goals — with saved templates that record income, savings and debt payments in one step.",
  },
  {
    title: "iRealtee",
    href: "https://irealtee.com",
    description:
      "Real estate platform's public site — property search, agent portfolios and white-label branding for each brokerage — built in Astro and Vue.",
  },
  {
    title: "Coco Chaport",
    description:
      "LINE-integrated chat platform where Japanese students report bullying to a bot and get handed to counselors in a real-time operator console.",
  },
];
