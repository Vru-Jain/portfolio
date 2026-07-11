export type Metric = {
  before?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

export type Flagship = {
  slug: "nautos" | "cgpo" | "parsel";
  name: string;
  /** Home-card screenshot (public/ path + intrinsic size); card renders without it. */
  cover?: { src: string; width: number; height: number };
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
  role: "AI Engineer",
  location: "Mumbai",
  thesis:
    "I build AI systems that read documents, model markets, and run in production — for maritime, finance, and agriculture.",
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
    role: "Solo developer",
    timeline: "2025 - present",
    dataLine: "22 min → 40 sec per document",
    tagline:
      "Maritime document intelligence, in production at Martech Systems. A multi-tenant SaaS that turns vessel paperwork into structured data — built and operated by one engineer.",
    dek: "Maritime document intelligence in production at Martech Systems — a multi-tenant SaaS built and run by one engineer.",
    stack: [], // TODO(interview): stack pending — do not guess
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
    cover: { src: "/work/cgpo-landing-800.webp", width: 800, height: 500 },
    dataLine: "GNN + A2C · T4 GPU · scale-to-zero backend",
    role: "Research & full-stack", // INTERVIEW: confirm
    timeline: "Dec 2025 — 2026", // INTERVIEW: confirm
    tagline:
      "A graph neural network and an A2C agent allocate a stock portfolio over a live market graph — trained on a T4 GPU, served from a scale-to-zero backend, documented in a research paper.",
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
    role: "Design & build", // INTERVIEW: confirm
    timeline: "2026", // INTERVIEW: confirm
    dataLine: "13 min → 0.2 s to open a 492-page manual",
    tagline:
      "A deterministic table-extraction engine for spare-parts manuals — fully offline, rule-based, and faster than the ML tier it replaced. No models where rules win.",
    dek: "A deterministic PDF table-extraction engine for spare-parts manuals — offline, rule-based, and faster than the ML alternative it replaced.",
    stack: ["Python", "PyMuPDF", "RapidOCR (ONNX)", "pandas", "Qt", "PyInstaller"],
    links: [{ label: "Code", href: "https://github.com/Vru-Jain/parsel" }],
    metrics: [
      {
        before: "13 min",
        value: 0.2,
        decimals: 1,
        suffix: " s",
        label: "to open a 492-page manual — PyMuPDF vs pdfplumber",
      },
      { value: 117, label: "tests in the suite" },
      { value: 150, suffix: " MB", label: "packaged, fully offline" },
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
    name: "Financial Markets — with honors",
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
    "I'm Vrushabh — an AI engineer in Mumbai. At Martech Systems I'm the solo developer behind NAUTOS, a document-intelligence platform that maritime operations teams use in production every day.",
    "Around it: a GNN-plus-RL portfolio optimizer with an accompanying research paper, a deterministic PDF extraction engine that beat its ML alternative byte-for-byte, and an air-quality dashboard. I presented at the UK-India Advanced AI Bootcamp — a pre-summit event of the AI Impact Summit, run by Network Science with the UK Government.",
    "I completed the British Council's Climate Skills — Seeds for Transition India programme in 2025.",
  ],
  education: "", // INTERVIEW: pending — never invent a degree, institution, or year
  photoCaption:
    "Presenting at the UK-India Advanced AI Bootcamp — Network Science × UK Government.",
};

export const pullQuote = {
  text: "Deterministic where it matters. AI only at the edges.",
  attribution: "engineering principle, from Parsel",
};
