export type Experience = {
  role: string;
  organisation: string;
  context: string;
  period: string;
  kind: "Leadership" | "Education";
  summary: string;
  points: string[];
  skills: string[];
};

/**
 * Extracurricular leadership only — no employment history is claimed,
 * because none has been provided.
 */
export const experiences: Experience[] = [
  {
    role: "President",
    organisation: "EPIMUSIK",
    context: "EPITECH Benin · Student association",
    period: "Current",
    kind: "Leadership",
    summary:
      "I lead EPIMUSIK, the music association at EPITECH Benin. It is an extracurricular responsibility rather than a job, and it is where I practise the parts of engineering that are not code: getting a group of people to agree on a plan, and then actually delivering it.",
    points: [
      "Coordinate a team of student members around shared objectives and deadlines.",
      "Plan and organise events end to end, from the first idea through to the day itself.",
      "Act as the point of contact between the association, its members and the school.",
      "Keep communication clear and decisions documented so the group stays aligned.",
    ],
    skills: ["Leadership", "Team coordination", "Organisation", "Communication", "Event planning", "Collaboration"],
  },
];

export type Education = {
  institution: string;
  credential: string;
  status: string;
  period: string;
  location: string;
  points: string[];
};

export const education: Education[] = [
  {
    institution: "EPITECH Benin",
    credential: "Computer Science",
    status: "Third year — in progress",
    period: "Current",
    location: "Cotonou, Benin",
    points: [
      "EPITECH's project-based curriculum: learning is driven by building and shipping real software rather than by lectures.",
      "Work spans systems programming in C and C++, web development, algorithms and collaborative team projects.",
      "Consistent use of Git, code review and peer collaboration as part of everyday coursework.",
    ],
  },
];

export const lookingFor = [
  {
    title: "Software Engineering Internships",
    detail: "A team where I can contribute to a real codebase and be reviewed properly.",
  },
  {
    title: "Frontend & Full-Stack Development",
    detail: "Product work in React, Next.js and TypeScript, with real users at the end of it.",
  },
  {
    title: "AI Engineering Opportunities",
    detail: "Applied AI — retrieval, evaluation and the engineering that makes a model trustworthy.",
  },
  {
    title: "International Remote Internships",
    detail: "I work comfortably in English and French, across time zones and asynchronously.",
  },
  {
    title: "Collaborative Software Projects",
    detail: "Open source or team builds where the bar for quality is high.",
  },
];
