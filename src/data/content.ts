export type NavLink = { label: string; href: string };
export type Job = {
  company: string;
  location: string;
  dates: string;
  roles: { title: string; highlights: string[] }[];
};
export type Project = { title: string; description: string; href: string };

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
    location: "Lusail, Qatar",
    dates: "February 2026 - June 2026",
    roles: [
      {
        title: "Web Developer",
        highlights: [
          "Built 3 (three) mobile-responsive WordPress websites with custom theme development for automotive clients",
          "Maintained 8 (eight) WordPress websites intended for content changes, feature implementations, security improvements, and digital media presence releases",
          "Collaborated with SEO specialists for improving a Wordpress website, reducing technical issues by 91%, achieving a 22% increase in site optimization metrics",
          "Optimized 2 (two) WordPress websites’ performance, achieving a 90+ Lighthouse/PageSpeed insights",
        ],
      },
    ],
  },
  {
    company: "Marketing Master IO",
    location: "Makati, Philippines",
    dates: "September 2024 - February 2026",
    roles: [
      {
        title: "Fullstack Web Developer",
        highlights: [
          "Built and enhanced a multi-repo real estate CRM platform using Vue 3, TypeScript, Astro, PHP/CodeIgniter, and Firebase Functions, supporting both internal operations and public-facing property experiences",
          "Integrated lead capture, OTP verification, Cloudflare Turnstile validation, and analytics endpoints using PHP/CodeIgniter, improving inquiry security and making contact and conversion tracking more reliable",
          "Designed and maintained whitelabel, branding, sitemap, and SEO features using Astro and Vue, improving discoverability and enabling customizable client-facing real estate pages",
        ],
      },
    ],
  },
  {
    company: "adish International Corporation",
    location: "Makati, Philippines",
    dates: "February 2023 - September 2024",
    roles: [
      {
        title: "Lead Frontend Developer",
        highlights: [
          "Oversaw the development team through handling coding, task management, code reviews, mentoring and evaluations",
          "Developed coding guidelines and scalable architectural frameworks",
          "Created responsive, interactive global frontend components optimized for APIs and cross-browser compatibility",
        ],
      },
      {
        title: "Fullstack Web Developer",
        highlights: [
          "Integrated interactive and dynamic features based on Figma prototypes, utilizing modern Javascript frameworks and libraries",
          "Contributed to internal documentation and knowledge bases, ensuring accessible and up-to-date resources for the development team",
          "Implemented features and bug fixes with a focus on efficiency, scalability, and maintainability",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  { title: "Project one", description: "Short description.", href: "#" },
  { title: "Project two", description: "Short description.", href: "#" },
  { title: "Project three", description: "Short description.", href: "#" },
];
