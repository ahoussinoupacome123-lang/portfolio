export type Experience = {
  role: string;
  organisation: string;
  context: string;
  period: string;
  kind: "Leadership" | "Teaching";
  summary: string;
  points: string[];
  skills: string[];
};

/**
 * Every entry is taken from the owner's own CV: one student-association
 * leadership role and two teaching posts. Nothing is inferred or embellished,
 * and no software-engineering employment is claimed, because there is none.
 */
export const experiences: Experience[] = [
  {
    role: "President",
    organisation: "EPIMUSIK",
    context: "EPITECH Benin · Student association",
    period: "Current",
    kind: "Leadership",
    summary:
      "I lead EPIMUSIK, the student music club at EPITECH Benin — around 30 members. It is an extracurricular responsibility rather than a job, and it is where I practise the parts of engineering that are not code: getting a group of people to agree on a plan, and then actually delivering it.",
    points: [
      "Coordinate a team of roughly 30 student members around shared objectives and deadlines.",
      "Plan and organise events end to end, from the first idea through to the day itself.",
      "Act as the point of contact between the association, its members and the school.",
      "Keep communication clear and decisions documented so the group stays aligned.",
    ],
    skills: ["Leadership", "Team coordination", "Organisation", "Communication", "Event planning", "Collaboration"],
  },
  {
    role: "ICT & IT Teacher",
    organisation: "Datus International School",
    context: "Ghana",
    period: "Oct – Dec 2025",
    kind: "Teaching",
    summary:
      "Taught ICT and IT to senior high school students. Teaching turned out to be the fastest way to find the holes in my own understanding: you cannot hand-wave a concept to a room of teenagers who will ask why.",
    points: [
      "Prepared course material and structured it so it could be followed without me in the room.",
      "Mentored students through practical, hands-on work rather than theory alone.",
    ],
    skills: ["Teaching", "Communication", "Course material", "Mentoring", "Explaining technical work"],
  },
  {
    role: "Teaching Assistant",
    organisation: "GISAM College",
    context: "Ashaiman, Ghana",
    period: "Feb – Aug 2024",
    kind: "Teaching",
    summary:
      "Supported teaching across a full academic cycle — planning, materials, examinations and results.",
    points: [
      "Planned lessons and built the supporting course materials.",
      "Prepared examinations and organised the results.",
    ],
    skills: ["Planning", "Organisation", "Assessment", "Collaboration"],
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
    credential: "BSc Computer Science — third year",
    status: "In progress",
    period: "2024 – 2027",
    location: "Cotonou, Benin",
    points: [
      "EPITECH's project-based curriculum: learning is driven by building and shipping real software rather than by lectures.",
      "Work spans systems programming in C and C++, web development, algorithms, networking and concurrency.",
      "Most projects are delivered in a team, on a deadline, with Git and peer review as part of everyday coursework.",
    ],
  },
  {
    institution: "Common Wealth College La Paz",
    credential: "High School Diploma",
    status: "Completed",
    period: "2022 – 2024",
    location: "Accra, Ghana",
    points: [
      "Completed secondary education in Ghana, which is where my English became a working language rather than a school subject.",
    ],
  },
];

/** Certificates listed on the CV — nothing here is inferred or embellished. */
export type Certificate = { title: string; issuer: string; year: string };

export const certificates: Certificate[] = [
  { title: "What the Internet Needs to Thrive", issuer: "Internet Society", year: "2026" },
  { title: "What the Internet Needs to Exist", issuer: "Internet Society", year: "2026" },
  { title: "Introduction to Web Design with HTML and CSS", issuer: "CHISQUARES", year: "2024" },
];

export const lookingFor = [
  {
    title: "Junior Front-End & Full-Stack Roles",
    detail: "Product work in React, Next.js and TypeScript, with real users at the end of it.",
  },
  {
    title: "Software Engineering Internships",
    detail: "A team where I can contribute to a real codebase and be reviewed properly.",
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
