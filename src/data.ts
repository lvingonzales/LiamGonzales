export type Project = {
  title: string;
  description: string;
  stack: string[];
  externalLink?: string | null;
  repoLink?: string | null;
  filePath?: string | null;
};

export const exampleProjects: Project[] = [
  {
    title: "Project Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    stack: ["React", "Typescript", "Tailwind", "Node.js"],
    externalLink: "#",
    repoLink: "#",
    filePath: "#",
  },
  {
    title: "Project Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    stack: ["React", "Typescript", "Tailwind", "Node.js"],
    externalLink: "#",
    filePath: "#",
  },
  {
    title: "Project Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    stack: ["React", "Typescript", "Tailwind", "Node.js"],
    externalLink: "#",
    repoLink: "#",
  },
];
