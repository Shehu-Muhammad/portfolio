export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "recipe-discovery-app",
    title: "Recipe Discovery Platform",
    description:
      "Full-stack application integrating a third-party API to search, filter, and display recipes.",
    tech: ["Next.js", "TypeScript", "REST API", "Tailwind CSS"],
    github: "https://github.com/Shehu-Muhammad",
    live: "#",
  },
  {
    slug: "osrs-flipping-tool",
    title: "OSRS Flipping Tool",
    description:
      "Data-driven tool that calculates margins and profit projections for in-game trading.",
    tech: ["Next.js", "APIs", "Data Visualization"],
    github: "https://github.com/Shehu-Muhammad",
  },
];
