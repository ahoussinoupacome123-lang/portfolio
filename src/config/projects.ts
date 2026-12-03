export type ProjectCategory = "Web Development" | "Artificial Intelligence" | "Software Engineering";

export type Shot = {
  src: string;
  alt: string;
  /** Caption shown under the image in the detail view. */
  caption: string;
  width: number;
  height: number;
  /** True when the pixels come from the real application running locally. */
  authentic: boolean;
};

export type Metric = { label: string; value: string; note?: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  categories: ProjectCategory[];
  /** One-paragraph pitch used on the card. */
  summary: string;
  problem: string;
  solution: string;
  features: { title: string; detail: string }[];
  stack: string[];
  /** Verifiable contribution facts only. */
  contribution: {
    role: string;
    commits: string;
    points: string[];
  };
  learned: string[];
  metrics?: Metric[];
  /** Honest framing of scope, data and limits. */
  disclosure?: string;
  repo: string;
  demo?: string;
  cover: string;
  shots: Shot[];
  accent: string;
};

const K = "/projects/kronos-pi";
const S = "/projects/ai-sensai";
const H = "/projects/hemolink";

export const projects: Project[] = [
  {
    slug: "kronos-pi",
    name: "Kronos-PI",
    tagline: "Catching mule accounts before the cash-out, across rival payment operators.",
    year: "2026",
    categories: ["Artificial Intelligence", "Software Engineering", "Web Development"],
    summary:
      "A fraud-detection platform for West Africa's instant payment scheme. It cross-references customer complaints from several mobile-money operators to expose mule accounts before the money is withdrawn, and turns every legitimate complaint into a deadline-tracked dispute case.",
    problem:
      "On the UEMOA instant payment rail, a transfer settles in about 20 seconds and is irrevocable. The victim banks with one operator and the mule account sits with a competitor, so each operator only ever sees half the story. Worse, the most common honest complaint (\"I sent it to the wrong number\") and the most common scam (\"I made a mistake, please send it back\") are told with the exact same words — no single operator can tell them apart.",
    solution:
      "Complaints are read into structured records by a locally-hosted LLM, the beneficiary alias is hashed with HMAC-SHA256 so raw text never leaves the operator, and a consortium hub builds a graph over the pseudonymised records. At least 3 independent complainants, on at least 2 networks, inside a 60-minute window raises a \"probable mule\" alert naming the operators to warn and the amount still freezable. Genuine mistakes instead become a pre-filled dispute file with a regulatory countdown. The system recommends and documents — it never freezes anything on its own.",
    features: [
      { title: "Complaint extractor", detail: "Locally-run LLM with guided JSON decoding — resilient to typos, mixed local French and amounts written \"25mil\" or \"25.000F\"." },
      { title: "Cross-operator mule radar", detail: "Pseudonymised complaint graph with a sliding window rule plus a plausibility score, returning the operators to alert." },
      { title: "Incident radar", detail: "Embedding-based clustering and spike detection to catch a rail outage before the ticket avalanche." },
      { title: "Pre-filled dispute case", detail: "Cancellation request generated in an ISO 20022-inspired format, carrying the extracted evidence." },
      { title: "Regulatory timer", detail: "Tracks the D+3 working-day and D+30 deadlines and warns before expiry." },
      { title: "Hash-chained audit trail", detail: "Every decision logged as JSON with its evidence and the human who signed it." },
    ],
    stack: ["Python", "Qwen2.5", "vLLM", "bge-m3", "NetworkX", "HMAC-SHA256", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP", "Lenis"],
    contribution: {
      role: "Lead contributor — team project (3 contributors)",
      commits: "135 of 162 commits (83%)",
      points: [
        "Built the measured Python pipeline end to end: extraction, pseudonymisation, graph hub, incident radar, dispute files, regulatory timer and audit trail.",
        "Built the Next.js platform — marketing site, authenticated dashboard, alert graph replay and the grounded assistant — reading only from the pipeline's published results.",
        "Set up the benchmark harness that compares the consortium approach against the single-operator keyword baseline, so every figure in the README is regenerated from measurements rather than written by hand.",
      ],
    },
    learned: [
      "Designing a system where privacy is structural: only a salted hash and a few coarse fields ever cross an organisational boundary.",
      "Holding a hard line between a recommendation and an action — the product never freezes funds, it hands a human a documented decision.",
      "Publishing honest numbers: anything that was not measured is written \"not measured\" rather than quietly estimated.",
    ],
    metrics: [
      { label: "Campaign recall", value: "60% → 100%", note: "single operator vs. consortium" },
      { label: "Median detection", value: "29 → 13 min" },
      { label: "Still-freezable funds", value: "367k → 920k FCFA" },
      { label: "Field extraction F1", value: "0.959 → 0.982", note: "regex baseline vs. local LLM" },
    ],
    disclosure:
      "Built for the GPU Challenge 2026 as team Token Titans. Every figure comes from the repository's own benchmark run (Tesla T4, 20,000 synthetic complaints over 7 days). All data is synthetic and the three operators are fictional — no real operator is described. The product brand shown inside the interface is \"SikaX\".",
    repo: "https://github.com/ahoussinoupacome123-lang/Kronos-PI",
    cover: `${K}/landing.webp`,
    accent: "#9BE15D",
    shots: [
      { src: `${K}/landing.webp`, alt: "Kronos-PI marketing site hero reading 'Gelez l'argent volé avant le retrait'", caption: "Public landing page, replaying a real alert from the measured results.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/dashboard.webp`, alt: "Kronos-PI dashboard showing freezable funds, detection delay and next actions", caption: "Operator dashboard — today's actions ranked by urgency, every figure read from the pipeline output.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/alerts.webp`, alt: "Consortium alert list with complainants, networks, score and amounts", caption: "Consortium alert queue: complainants, networks crossed, score and amount still freezable.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/alert-detail.webp`, alt: "Alert detail with convergence graph and human decision panel", caption: "Alert detail — the convergence graph replays, and the decision requires a written reason.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/evidence.webp`, alt: "Measured results page comparing the baseline with the consortium approach", caption: "Measured evidence: the consortium approach against the single-operator baseline.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/incidents.webp`, alt: "Incident radar showing a detected interoperability outage", caption: "Incident radar — a rail outage surfaced from a spike in clustered complaints.", width: 1600, height: 1000, authentic: true },
      { src: `${K}/cases.webp`, alt: "Dispute case list with regulatory deadlines", caption: "Dispute cases with their D+3 and D+30 regulatory deadlines.", width: 1600, height: 1000, authentic: true },
    ],
  },
  {
    slug: "ai-sensai",
    name: "AI-SENSAI",
    tagline: "A local assistant that answers questions about your PDF — and shows its sources.",
    year: "2026",
    categories: ["Artificial Intelligence", "Software Engineering"],
    summary:
      "Sensai answers a list of questions about a long PDF and writes a sourced answers.md: for every question, the answer, the page it came from and a word-for-word quote. Everything runs on your own machine through Ollama, with no LLM framework — the code talks to the HTTP API directly.",
    problem:
      "A student or researcher with a long, private document and a list of questions faces two bad options: read for hours, or paste confidential material into a cloud model and get back fluent answers with no way to tell which ones are invented.",
    solution:
      "A retrieval pipeline runs entirely offline: the PDF is split into overlapping per-page chunks, embedded into a local JSON index and searched by cosine similarity. The model must reply inside a JSON schema of {answer, page, quote}; invalid output is retried and never written. Two independent checks then score every answer — a deterministic test that the quote really appears in the page text, and an LLM judge on faithfulness. When the two disagree, the answer is flagged for review.",
    features: [
      { title: "Sourced answers", detail: "Every answer carries its page number and a verbatim quote, with a clickable link into the PDF at that page." },
      { title: "Hallucination detection", detail: "A deterministic quote check plus an LLM judge; disagreements are surfaced rather than hidden." },
      { title: "Living document", detail: "Re-running a single question rewrites only its section of answers.md — every other byte stays identical." },
      { title: "Web UI", detail: "Upload a PDF, stream answers in, re-run one question, chat with a live token/context meter, light and dark themes." },
      { title: "Cross-session memory", detail: "Past sessions are stored as JSON and embedded, so \"what did we discuss earlier?\" actually recalls it." },
      { title: "Branch and interrupt", detail: "Edit an earlier message to fork a branch, or interrupt a streaming reply and redirect it mid-sentence." },
    ],
    stack: ["Python", "Ollama", "qwen3:4b", "nomic-embed-text", "NumPy", "pypdf", "pytest", "JavaScript", "HTML", "CSS"],
    contribution: {
      role: "Lead contributor — team project (2 contributors)",
      commits: "62 of 91 commits (68%)",
      points: [
        "Built the retrieval and answering pipeline: ingestion, chunking, embedding index, cosine retrieval and schema-constrained answering with retries.",
        "Built the evaluation layer — the deterministic quote check and the LLM judge — plus the writer that keeps answers.md a stable, section-addressable living document.",
        "Built the web interface over the unchanged CLI backend: streaming via server-sent events, token meter, per-question re-runs, settings and feature flags.",
      ],
    },
    learned: [
      "A small local model cannot be trusted on fluency alone — the interesting engineering is in the checks around it, not the prompt.",
      "Constraining a model to a JSON schema turns an unpredictable text generator into something the rest of the program can actually consume.",
      "Writing an output file idempotently, so re-running one question touches one section and nothing else, is harder and more valuable than regenerating the whole thing.",
    ],
    metrics: [
      { label: "Automated tests", value: "398 passing", note: "verified by running the suite" },
      { label: "Dependencies", value: "No LLM framework", note: "direct HTTP to Ollama" },
      { label: "Data leaving the machine", value: "None" },
    ],
    disclosure:
      "An EPITECH project. The screenshots are the real web interface running end to end against the repository's own scripted Ollama stand-in (scripts/demo_video/stub_ollama.py), because this build environment cannot reach the Ollama model registry. The interface, retrieval, quote check, judge and answers.md writer are the real code paths — only the model's text is scripted. The 398-test figure was produced by running the suite here.",
    repo: "https://github.com/ahoussinoupacome123-lang/AI-SENSAI",
    cover: `${S}/answers.webp`,
    accent: "#34D399",
    shots: [
      { src: `${S}/answers.webp`, alt: "Sensai answering a question with a quote from page 15 of the PDF", caption: "Nine questions answered, each with its page and a word-for-word quote.", width: 1600, height: 1000, authentic: true },
      { src: `${S}/summary.webp`, alt: "Run summary showing 9/9 answered, 7/7 sourced, 9/9 judged faithful, 0 needing review", caption: "Run summary — quote-check and judge agreement reported side by side.", width: 1600, height: 1000, authentic: true },
      { src: `${S}/answers-md.webp`, alt: "The generated answers.md file shown in the viewer", caption: "The generated answers.md — section markers let one question be rewritten in place.", width: 1600, height: 1000, authentic: true },
      { src: `${S}/dark.webp`, alt: "Sensai web interface in dark theme", caption: "Dark theme, with the quote-check and judge badges on each answer.", width: 1600, height: 1000, authentic: true },
      { src: `${S}/start.webp`, alt: "Sensai start screen with suggestion chips", caption: "Start screen: attach a PDF, or try the bundled demo document.", width: 1600, height: 1000, authentic: true },
    ],
  },
  {
    slug: "hemolink",
    name: "HemoLink",
    tagline: "Turning a first-time blood donor's three questions into three certainties.",
    year: "2026",
    categories: ["Web Development"],
    summary:
      "A reference landing experience for blood donation in Benin, built for the Figma-to-Code Challenge. It is designed so that a visitor who has never given blood leaves knowing whether they are eligible, where to go, and exactly what the experience will be like.",
    problem:
      "Most people who would be willing to donate blood never do, because the three things standing in the way — am I allowed, where do I go, what actually happens to me — are scattered, vague or intimidating. The brief was to remove all three doubts on a single page.",
    solution:
      "A single-page Next.js application structured as an emotional funnel that turns pragmatic: why it matters, who can donate, an interactive eligibility simulator, a step-by-step walkthrough of the donation itself, a searchable centre directory with an interactive map, live-styled blood reserves and a filterable FAQ. No backend — all data is local and static, as the brief required.",
    features: [
      { title: "Eligibility simulator", detail: "Five fields, Benin donation rules (18–65, ≥50 kg, 3 months for men / 4 for women), with three distinct result states." },
      { title: "Cross-field validation", detail: "Age is checked against birth year with a contextual message, and every numeric field rejects non-numeric input on keypress, change and paste." },
      { title: "Centre directory + map", detail: "Ten CNTS centres across Benin, list/map/split views, text search, city and donation-type filters, Leaflet markers with geolocation and a Benin fallback." },
      { title: "Blood reserves", detail: "Eight blood groups with animated fill bars, a four-level colour code and an automatic banner when a group is critical." },
      { title: "Filterable FAQ", detail: "Twelve questions across five categories with an animated accordion." },
      { title: "Accessibility", detail: "Semantic landmarks, ARIA roles, full keyboard navigation, visible focus rings and WCAG AA contrast." },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Leaflet", "Lucide React", "Vitest", "Playwright", "axe-core"],
    contribution: {
      role: "Sole author",
      commits: "67 of 67 commits (100%)",
      points: [
        "Designed and built every section, the design system and the component architecture from the Figma brief, in eight days.",
        "Wrote the eligibility rules as a pure, unit-tested function kept entirely separate from the form UI.",
        "Set up the quality gate: Vitest unit tests, Playwright smoke and axe-core accessibility tests, a Lighthouse budget and a GitHub Actions CI workflow.",
      ],
    },
    learned: [
      "Merging two sections because they are one continuous experience for the user, rather than keeping them apart because the brief listed them separately.",
      "Defensive input handling is a design problem as much as a validation problem — the best error message explains the inconsistency back to the user in their own numbers.",
      "Keeping pure domain logic out of components makes the interesting part trivially testable.",
    ],
    metrics: [
      { label: "Production build", value: "Passing", note: "verified locally" },
      { label: "Centres mapped", value: "10 across Benin" },
      { label: "Backend services", value: "None required" },
    ],
    disclosure:
      "Built solo for the Figma-to-Code Challenge, Edition 4. The centre data is illustrative demonstration data, as the brief specified, and the site carries a medical disclaimer. The map tiles are blank in the directory screenshot only because this capture environment blocks OpenStreetMap — the markers and the map itself are live.",
    repo: "https://github.com/ahoussinoupacome123-lang/FIGMA_TO_CODE_CHALLENGE",
    /** Verified reachable: HTTP 200, serves the real HemoLink app. */
    demo: "https://figma-to-code-challenge-web.vercel.app/",
    cover: `${H}/hero.webp`,
    accent: "#FB7185",
    shots: [
      { src: `${H}/hero.webp`, alt: "HemoLink hero reading 'Chaque Goutte Compte'", caption: "Hero — a live urgency indicator and the two things a visitor actually needs to do.", width: 1600, height: 1000, authentic: true },
      { src: `${H}/eligibility.webp`, alt: "Eligibility simulator filled in and returning an eligible result", caption: "The eligibility simulator, filled in and answered — a real run, not a mock-up.", width: 1600, height: 1020, authentic: true },
      { src: `${H}/centers.webp`, alt: "Centre directory with list and interactive map side by side", caption: "Centre directory and map, side by side, with filters and geolocation.", width: 1600, height: 1000, authentic: true },
      { src: `${H}/reserves.webp`, alt: "Blood reserve levels for eight blood groups", caption: "Blood reserves — eight groups, four severity levels, automatic critical banner.", width: 1600, height: 1000, authentic: true },
      { src: `${H}/process.webp`, alt: "Step-by-step donation timeline", caption: "The donation itself, step by step, with timings — removing the last unknown.", width: 1600, height: 1000, authentic: true },
      { src: `${H}/faq.webp`, alt: "Filterable FAQ accordion", caption: "Twelve questions, five filterable categories, animated accordion.", width: 1600, height: 1000, authentic: true },
      { src: `${H}/mobile.webp`, alt: "HemoLink hero on a phone screen", caption: "The same hero on a phone — the layout is designed mobile-first.", width: 1179, height: 1980, authentic: true },
    ],
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Web Development",
  "Artificial Intelligence",
  "Software Engineering",
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/**
 * Other work listed on the CV. Named only — no descriptions are invented and
 * no links are given, because these were not inspected for this portfolio.
 */
export const alsoBuilt = [
  "R-Type — networked multiplayer game (C++17, UDP, ECS)",
  "Zappy — client/server network and concurrency project (C, C++)",
  "Raytracer — 3D rendering engine in C",
  "My Torch — a neural network written from scratch",
  "AI website generator (FastAPI, Docker)",
  "Loopwell — desktop audio application",
  "My_Radar", "My_TOP", "My_LS", "EPYTODO",
] as const;
