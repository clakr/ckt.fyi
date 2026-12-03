// All site copy lives here. Everything below is PLACEHOLDER content.
// TODO: replace with real content (see docs/wiki/content.md — agents must not invent it).

export type NavLink = { label: string; href: string };
export type Job = { company: string; role: string; dates: string; summary: string };
export type Project = { title: string; description: string; href: string };

export const site = {
  name: "Name Surname", // TODO: real name
  title: "ckt.fyi",
  description: "Personal portfolio — placeholder description.", // TODO
};

// In-page anchors. `href` must match a section id in src/pages/index.astro.
export const sections: NavLink[] = [
  { label: "Intro", href: "#intro" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

// TODO: socials not decided yet — replace labels and URLs.
export const socials: NavLink[] = [
  { label: "Social 1", href: "#" }, // TODO
  { label: "Social 2", href: "#" }, // TODO
  { label: "Social 3", href: "#" }, // TODO
];

// TODO: short, concise intro (one or two sentences).
export const intro =
  "Placeholder intro. One or two short sentences about who you are and what you do go here.";

// TODO: real experience.
export const experience: Job[] = [
  { company: "Company A", role: "Role", dates: "YYYY–YYYY", summary: "One-line summary of the role." },
  { company: "Company B", role: "Role", dates: "YYYY–YYYY", summary: "One-line summary of the role." },
  { company: "Company C", role: "Role", dates: "YYYY–YYYY", summary: "One-line summary of the role." },
];

// TODO: real projects.
export const projects: Project[] = [
  { title: "Project one", description: "Short description.", href: "#" },
  { title: "Project two", description: "Short description.", href: "#" },
  { title: "Project three", description: "Short description.", href: "#" },
];
