import type { LucideIcon } from "lucide-react";
import { Code2, Layout, Server, Database, Wrench, Compass } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  hint: string;
  items: string[];
};

/**
 * No proficiency percentages or star ratings by design — they would be
 * invented numbers. The grouping communicates scope; the projects show depth.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    hint: "Systems fundamentals through to typed application code",
    items: ["C", "C++", "Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    hint: "Component architecture, accessible interfaces, motion",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    hint: "Services and the contracts between them",
    items: ["Node.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    hint: "Relational modelling and querying",
    items: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    hint: "The daily workflow around the code",
    items: ["Git", "GitHub", "Linux", "Docker", "Make", "CMake", "Valgrind", "VS Code"],
  },
  {
    title: "Areas of Interest",
    icon: Compass,
    hint: "Where I'm actively deepening my work",
    items: ["Artificial Intelligence", "Cybersecurity", "Software Engineering", "Open Source"],
  },
];
