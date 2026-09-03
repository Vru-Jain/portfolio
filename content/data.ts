export type Metric = {
  before?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

/**
 * One state of a work card's scroll-stepped sequence. Frame 0 is the poster:
 * it is server-rendered and always visible, so no-JS, a failed hydration, a
 * crawler, or `prefers-reduced-motion` all still see a real screenshot.
 */
export type Frame = {
  src: string;
  width: number;
  height: number;
  /** Iosevka line naming this state. Site copy, so the voice rules apply. */
  caption: string;
};

/** One stage of a card that draws a real pipeline instead of screenshotting it. */
export type PipelineStage = {
  /** Short Iosevka token, e.g. "fingerprint". */
  label: string;
  /** What actually happens at this stage. */
  detail: string;
};

export type Flagship = {
  slug: "nautos" | "cgpo" | "parsel";
  name: string;
  /**
   * Card visual. A flagship has exactly one of these (asserted in tests):
   * `sequence` for products with a publishable UI, `pipeline` for Parsel,
   * whose dashboard only ever runs against client documents.
   */
  sequence?: Frame[];
  pipeline?: PipelineStage[];
  /** The card's single Iosevka data line, e.g. "22 min → 40 sec per document". */
  dataLine: string;
  role: string;
  timeline: string;
  tagline: string;
  dek: string;
  stack: string[];
  links: { label: string; href: string }[];
  metrics: Metric[];
};

export const site = {
  name: "Vrushabh Jain",
  role: "AI & Quant Developer",
  location: "Mumbai",
  thesis:
    "I build AI systems that read documents, model markets, and run in production: for maritime, finance, and agriculture.",
  /** Phrase inside `thesis` set in italic (title-page emphasis). */
  thesisEmphasis: "run in production",
  email: "vrushabhjain2016@gmail.com",
  statusLine: "building NAUTOS at Martech · training A2C agents on rented GPUs",
  links: [
    { label: "GitHub", href: "https://github.com/Vru-Jain" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vru-jain" },
    { label: "Stack Overflow", href: "https://stackoverflow.com/users/22717445" },
  ],
};

export const flagships: Flagship[] = [
  {
    slug: "nautos",
    name: "NAUTOS",
    // Captured from the public marketing site (nautos.ai), never from the
    // application behind its login: the product runs on client vessel
    // documentation and none of that is publishable.
    sequence: [
      {
        src: "/work/nautos-1-asks-1600.webp",
        width: 1600,
        height: 760,
        caption: "a chief engineer asks",
      },
      {
        src: "/work/nautos-2-searching-1600.webp",
        width: 1600,
        height: 760,
        caption: "searching 1,412 indexed pages",
      },
      {
        src: "/work/nautos-3-cited-1600.webp",
        width: 1600,
        height: 760,
        caption: "answered, cited to revision and page",
      },
    ],
    role: "Solo developer",
    timeline: "2025 - present",
    dataLine: "22 min → 40 sec per document",
    tagline:
      "Martech Systems' flagship RAG platform: natural-language answers over vessel documentation, owned from architecture through production by one engineer.",
    dek: "Martech Systems' flagship RAG platform. Sub-second natural-language retrieval over vessel documentation, built and run by one engineer.",
    stack: ["Python", "FastAPI", "RAG", "Chroma", "PGVector"], // from CV, 2026-07
    links: [], // work product — no public code/live links
    metrics: [
      {
        before: "22 min",
        value: 40,
        suffix: " sec",
        label: "per-document processing time", // INTERVIEW: confirm what this measures
      },
    ],
  },
  {
    slug: "cgpo",
    name: "CGPO",
    // Captured from the live deployment; every figure below is on that page.
    sequence: [
      {
        src: "/work/cgpo-1-allocation-1600.webp",
        width: 1600,
        height: 760,
        caption: "six positions, weighted live",
      },
      {
        src: "/work/cgpo-2-pipeline-1600.webp",
        width: 1600,
        height: 760,
        caption: "market graph, GNN inference, A2C agent",
      },
      {
        src: "/work/cgpo-3-results-1600.webp",
        width: 1600,
        height: 760,
        caption: "Sharpe 1.34 against 0.81 for the S&P 500",
      },
    ],
    dataLine: "GNN + A2C · T4 GPU · scale-to-zero backend",
    role: "Research & full-stack", // INTERVIEW: confirm
    timeline: "Dec 2025 - 2026", // INTERVIEW: confirm
    tagline:
      "A graph neural network and an A2C agent allocate a stock portfolio over a live market graph, trained on a T4 GPU, served from a scale-to-zero backend, documented in a research paper.",
    dek: "A cognitive graph portfolio optimizer: GNN + reinforcement learning over a live market graph, with a paper and a GPU backend that scales to zero.",
    stack: [
      "PyTorch Geometric",
      "Gymnasium",
      "FastAPI",
      "Modal (T4 GPU)",
      "Next.js",
      "Clerk",
      "Vercel",
    ],
    links: [
      { label: "Live", href: "https://cgpo-project.vercel.app" },
      { label: "Code", href: "https://github.com/Vru-Jain/CGPO-Project" },
      {
        label: "Paper",
        href: "https://github.com/Vru-Jain/CGPO-Project/blob/main/LogBook/CGPO_Research_Paper.pdf",
      },
    ],
    metrics: [],
  },
  {
    slug: "parsel",
    name: "Parsel",
    // No screenshot: the dashboard only ever runs against client manuals, so
    // the card draws the real pipeline instead. Stages match engine/ and the
    // repo README, in execution order.
    pipeline: [
      { label: "PDF", detail: "scanned or digital, OCR if no text layer" },
      { label: "extract", detail: "PyMuPDF blocks, scored by header quality" },
      { label: "map", detail: "exact alias match, then fuzzy" },
      { label: "fingerprint", detail: "a cache hit reuses it, a miss calls the LLM once" },
      { label: "QC", detail: "15 columns, rows missing key fields flagged" },
      { label: "Excel", detail: "one file per document" },
    ],
    role: "Design & build", // INTERVIEW: confirm
    timeline: "2026", // INTERVIEW: confirm
    dataLine: "13 min → 0.2 s to open a 492-page manual",
    tagline:
      "A deterministic table-extraction engine for spare-parts manuals, now serving a whole team from a multi-user web dashboard. A self-hosted LLM resolves a brand-new table layout once; a fingerprint cache handles every repeat.",
    dek: "Deterministic PDF table extraction for spare-parts manuals: a rule-based core behind a multi-user web dashboard, with a self-hosted LLM only for never-seen layouts.",
    stack: ["Python", "PyMuPDF", "RapidOCR (ONNX)", "pandas", "FastAPI", "React + Vite", "Ollama"],
    links: [{ label: "Code", href: "https://github.com/Vru-Jain/parsel" }],
    metrics: [
      {
        before: "13 min",
        value: 0.2,
        decimals: 1,
        suffix: " s",
        label: "to open a 492-page manual, PyMuPDF vs pdfplumber",
      },
      { value: 117, label: "tests in the engine suite" },
      {
        value: 1,
        label: "local-LLM call per new layout; every repeat resolves from the fingerprint cache",
      },
    ],
  },
];

export const alsoBuilt: { name: string; description: string; href?: string }[] = [
  {
    name: "agri-hub-policy",
    description:
      "Geospatial + predictive analytics for agricultural policy: satellite imagery, live market data, PyTorch LSTM forecasting.",
    href: "https://github.com/Vru-Jain/agri-hub-policy",
  },
  {
    name: "AQI Dashboard",
    description:
      "Community health & air-quality dashboard (Next.js + FastAPI) with survey analytics and ML respiratory-risk prediction.",
    href: "https://aqi-dashboard-eight.vercel.app",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  year: number;
  href?: string;
  /** Framed scan in About (public/ path + intrinsic size from npm run images). */
  image: { src: string; width: number; height: number };
}[] = [
  {
    name: "Financial Markets (with honors)",
    issuer: "Yale University · Coursera",
    year: 2023,
    href: "https://coursera.org/verify/XCHPWFC4BD5V",
    image: { src: "/certificates/yale-financial-markets-1200.webp", width: 1200, height: 927 },
  },
  {
    name: "Career Essentials in Data Analysis",
    issuer: "Microsoft × LinkedIn",
    year: 2023,
    image: { src: "/certificates/microsoft-data-analysis-1200.webp", width: 1200, height: 927 },
  },
  {
    name: "Robotic Process Automation Professional Certificate",
    issuer: "SS&C Blue Prism · LinkedIn Learning",
    year: 2023,
    image: { src: "/certificates/blueprism-rpa-1200.webp", width: 1200, height: 927 },
  },
];

export const about = {
  bio: [
    "I'm Vrushabh, an AI and quant developer in Mumbai. At Martech Systems I'm the developer behind NAUTOS, the company's flagship RAG platform, which maritime operations teams use in production every day.",
    "Around it: a GNN-plus-RL portfolio optimizer with an accompanying research paper, a deterministic PDF extraction engine that beat its ML alternative byte-for-byte, and an air-quality dashboard. I presented at the UK-India Advanced AI Bootcamp, a pre-summit event of the AI Impact Summit run by Network Science with the UK Government.",
    "I completed the British Council's Climate Skills: Seeds for Transition India programme in 2025.",
  ],
  education:
    "B.Sc. in Computer Science at Kishinchand Chellaram College, HSNC University Mumbai (expected April 2026), after transferring from Simon Fraser University, Canada.", // from CV, 2026-07
  photoCaption:
    "Presenting at the UK-India Advanced AI Bootcamp (Network Science × UK Government).",
};

export const pullQuote = {
  text: "Deterministic where it matters. AI only at the edges.",
  attribution: "engineering principle, from Parsel",
};
