/**
 * Central configuration for every piece of personal data on the site.
 * Nothing personal should be hard-coded in a component — change it here.
 */

export const site = {
  name: "Ahoussinou Pacome",
  initials: "AP",
  /** Short professional label used in the nav, footer and document title. */
  role: "Software Developer",
  headline: "Building thoughtful software. Exploring the possibilities of AI.",
  intro:
    "I'm a Computer Science student at EPITECH Benin passionate about software engineering, web development, and artificial intelligence. I enjoy turning ideas into practical digital experiences and continuously challenging myself through real-world projects.",
  availability: "Open to Junior Front-End Roles & Internships",
  location: "Cotonou, Benin",
  locale: "en",

  /** Used for canonical URLs, sitemap, Open Graph. Overridden at build time by NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ahoussinoupacome123-lang.github.io/portfolio",

  seo: {
    title: "Ahoussinou Pacome — Software Developer & AI Enthusiast",
    description:
      "Computer Science student at EPITECH Benin building full-stack web applications and AI-powered tools. Open to software engineering, frontend and AI internships, remotely or on site.",
    keywords: [
      "Ahoussinou Pacome",
      "Software Developer",
      "Full-Stack Developer",
      "AI Engineering",
      "EPITECH Benin",
      "Cotonou",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "Software Engineering Internship",
    ],
  },
} as const;

export const profile = {
  name: "Ahoussinou Pacome",
  location: "Cotonou, Benin",
  education: "EPITECH Benin",
  level: "Third-year Computer Science",
  languages: ["French", "English", "Spanish", "Fon", "Twi"],
} as const;

export const positioning = [
  "Software Developer",
  "Full-Stack Web Developer",
  "AI Enthusiast",
  "Computer Science Student",
  "Future Software Engineer",
] as const;

export const interests = [
  "Software Engineering",
  "Web Development",
  "Artificial Intelligence",
  "AI Engineering",
  "Cybersecurity",
  "Open Source",
  "Building practical digital solutions",
] as const;

/** Contact details. Only verified, owner-approved details appear here. */
export const contact = {
  email: "ahoussinoupacome123@gmail.com",
  /** EPITECH student address; shown alongside the personal one. */
  schoolEmail: "pacome.ahoussinou@epitech.eu",
  github: "https://github.com/ahoussinoupacome123-lang",
  githubHandle: "ahoussinoupacome123-lang",
  /** Taken from the owner's own CV. */
  linkedin: "https://www.linkedin.com/in/ahoussinou-pacome-182313333",
  linkedinHandle: "ahoussinou-pacome-182313333",
  location: "Cotonou, Benin",
} as const;

/**
 * Curriculum vitae.
 *
 * Drop the PDF at `public/documents/<file>` and it is picked up automatically
 * on the next build — `src/lib/cv.ts` checks the filesystem, so no flag to flip.
 * While the file is absent every "Download CV" control degrades honestly into a
 * "Request CV by email" action instead of linking to a 404.
 */
export type CvLang = "en" | "fr";

/**
 * The two CV documents. Each is rendered from its own source in the repo root
 * (cv-source.html, cv-source-fr.html) and dropped into public/documents/.
 */
export const cvDocs = {
  en: {
    file: "pacome-ahoussinou-cv.pdf",
    label: "English",
    short: "EN",
    /** Used for the download control's wording in that language. */
    action: "Download CV",
  },
  fr: {
    file: "pacome-ahoussinou-cv-fr.pdf",
    label: "Français",
    short: "FR",
    action: "Télécharger le CV",
  },
} as const;

export function cvPath(lang: CvLang): string {
  return `/documents/${cvDocs[lang].file}`;
}

/** The default document, used wherever only one control is shown. */
export const cv = cvDocs.en;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];
