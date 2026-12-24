export type ProjectId = "cv-maxing" | "enzyme" | "f1" | "deadlines";

export interface ProjectItem {
  id: ProjectId;
  title: string;
  domain: string;
  summary: string;
  detailNote: string;
  interactionHint: string;
  url: string;
  linkLabel?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "cv-maxing",
    title: "CV Maxing",
    domain: "AI & software engineering",
    summary:
      "Compares your CV with a job posting, asks about what is missing, and writes an updated version from your answers.",
    detailNote:
      "AI agents read both documents and check how the CV relates to the role. You can answer or skip each question, then review the new CV and download it as PDF or Markdown.",
    interactionHint:
      "Switch between before and after to see the answer enter the CV.",
    url: "https://github.com/zelario/cv-maxing",
  },
  {
    id: "enzyme",
    title: "Enzymatic polyester degradation",
    domain: "Machine learning & bioinformatics",
    summary:
      "Which enzymes can break down plastic? Models that predict PET degradation from the protein sequence alone.",
    detailNote:
      "Trained on 634 sequences and tested on enzymes unlike the ones it learned from, the selected model reached a ROC-AUC of 0.94. Shown here is IsPETase, an enzyme that breaks down PET.",
    interactionHint:
      "Pick one of the three amino acids that cut the plastic to find it in the structure and in the sequence.",
    url: "https://github.com/zelario/enzymatic-polyester-degradation",
  },
  {
    id: "f1",
    title: "Formula 1 teammate analysis",
    domain: "Data science & telemetry",
    summary:
      "Two teammates, the same car, different lap times. Qualifying telemetry shows where the gap comes from.",
    detailNote:
      "Fernando Alonso and Lance Stroll in Q1 of the 2025 Japanese GP. Stroll was 0.934 s slower over the lap, and 0.25 s of that was lost at Spoon Curve.",
    interactionHint:
      "Drag the slider to follow the lap on the track and on the speed traces.",
    url: "https://github.com/zelario/f1-teammate-analysis",
  },
  {
    id: "deadlines",
    title: "Procedural deadline calculator",
    domain: "Legal tech & software engineering",
    summary:
      "Calculates deadlines in Portuguese civil cases and shows the law behind each step.",
    detailNote:
      "It covers 20 procedural acts and, when a fact is missing, it refuses to give a date instead of guessing. Built by a university team of ten, in collaboration with ByTheLaw.",
    interactionHint:
      "Compare a simple count with the date the law gives, in a normal and in an urgent case.",
    url: "https://bythelaw-deadline-calculator.vercel.app",
    linkLabel: "Open the calculator",
  },
];

export const experience = [
  {
    org: "Stokedge",
    role: "Software Developer and Data Analyst",
    period: "2026",
    description:
      "Developing software and analyzing data to support business decisions.",
  },
  {
    org: "ByTheLaw",
    role: "Software Engineer Contributor",
    period: "2026",
    description:
      "Implemented legal rules and deadline-calculation logic for an automated procedural tool.",
  },
];

export const education = [
  {
    degree: "MSc in Artificial Intelligence and Data Science",
    institution: "University of Coimbra",
    period: "2026 to 2028 (expected)",
    note: "",
  },
  {
    degree: "BSc in Informatics Engineering",
    institution: "University of Coimbra",
    period: "2023 to 2026",
    note: "Grade: 16/20 (ECTS: A)",
  },
];

export const techGroups = [
  {
    label: "Programming languages",
    items: ["Python", "Java", "C", "C#", "SQL", "TypeScript"],
  },
  {
    label: "AI & data",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "PyTorch",
      "Matplotlib",
      "Seaborn",
      "LLMs",
      "AI Agents",
      "PostgreSQL",
    ],
  },
  {
    label: "Tools & infrastructure",
    items: ["Git", "Docker", "Azure", "Jira", "GitHub CI/CD", "Postman"],
  },
];

export const certifications = [
  { name: "Data Scientist Associate", issuer: "DataCamp", year: "2026" },
  { name: "Data Analyst Associate", issuer: "DataCamp", year: "2026" },
];

export const otherItems = {
  hackathons: ["ShiftHappens, 2025", "RESET, 2025", "RESET, 2024"],
  languages: [
    "Portuguese (Native)",
    "English (C2, British Council Certificate)",
  ],
};

export const contactLinks = {
  email: "josegaspamado@gmail.com",
  github: "https://github.com/zelario",
  linkedin: "https://www.linkedin.com/in/jose-gaspar-amado/",
  location: "Coimbra, Portugal",
};
