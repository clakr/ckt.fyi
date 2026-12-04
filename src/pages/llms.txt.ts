import type { APIRoute } from "astro";
import { experience, linkGroups, projects, site } from "../data/content";

export const GET: APIRoute = ({ site: url }) => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.jobTitle}. Portfolio: ${url}`,
    "",
    "## Experience",
    "",
    ...experience.map((job) => `- ${job.company}, ${job.role} (${job.dates}): ${job.summary}`),
    "",
    "## Projects",
    "",
    ...projects.map((project) => {
      const title = project.href ? `[${project.title}](${project.href})` : project.title;
      const archived = project.archived ? ", archived" : "";
      return `- ${title} (${project.stack.join(", ")}${archived}): ${project.description}`;
    }),
    ...linkGroups.flatMap((group) => [
      "",
      `## ${group.label}`,
      "",
      ...group.links.map((link) => `- [${link.label}](${link.href})`),
    ]),
  ];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
