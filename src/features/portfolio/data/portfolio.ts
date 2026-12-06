import type { Capability, Experiment, Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    number: "01",
    category: "PLATFORM ENGINEERING · MICROSOFT",
    title: "E2E Quality Engineering Platform",
    summary: "Making end-to-end validation more reliable, change-aware and useful across a large frontend codebase.",
    outcomes: [
      "Consolidated 11 team-owned configurations into centralized routing",
      "Reduced PR pipeline jobs from 20 to 10",
      "Expanded PR validation from 4 to 18 checks",
    ],
    tags: ["Playwright", "CI/CD", "Coverage", "Quality Engineering"],
    tone: "rose",
  },
  {
    number: "02",
    category: "FRONTEND ARCHITECTURE · TARGET",
    title: "Performance at the point of experience",
    summary: "Improving the performance of customer-facing web experiences through bundle, loading and rendering optimizations.",
    outcomes: [
      "Reduced JavaScript bundle size by 86%",
      "Reduced first-load JavaScript payload by 79%",
      "Applied lazy loading, tree-shaking and rendering optimizations",
    ],
    tags: ["Next.js", "JavaScript", "Core Web Vitals", "Performance"],
    tone: "sand",
  },
  {
    number: "03",
    category: "DEVELOPER EXPERIENCE · MICROSOFT",
    title: "Frontend platform modernization",
    summary: "Helping teams move towards consistent, documented and maintainable frontend patterns.",
    outcomes: [
      "Fluent UI migration patterns and reusable wrappers",
      "Component documentation and Storybook direction",
      "Migration guidance and adoption guardrails",
    ],
    tags: ["React", "Fluent UI", "Storybook", "Design Systems"],
    tone: "lavender",
  },
  {
    number: "04",
    category: "PERSONAL PROJECT · AI ENGINEERING",
    title: "AI Engineering Lab",
    summary: "A hands-on learning environment for understanding how modern language models work, from tokenization to agents.",
    outcomes: [
      "Built a browser-based Tokenization Playground",
      "Exploring attention, inference and model behaviour",
      "Growing a searchable knowledge base from learning notes",
    ],
    tags: ["LLMs", "Tokenization", "RAG", "Next.js"],
    tone: "mint",
  },
];

export const capabilities: Capability[] = [
  { title: "Frontend engineering", detail: "React · Next.js · TypeScript · JavaScript · CSS" },
  { title: "Platform & architecture", detail: "Microfrontends · Design systems · Module Federation · API architecture" },
  { title: "Quality & reliability", detail: "Playwright · Cypress · CI/CD · Observability · Test strategy" },
  { title: "AI engineering", detail: "LLM fundamentals · Tokenization · Embeddings · RAG · Agents" },
];

export const experiments: Experiment[] = [
  { number: "01", title: "Tokenization Playground", description: "Compare how different model tokenizers split the same input.", status: "BUILT", href: "https://github.com/dishamehta1995/ai-engineering-note/tree/main/projects/tokenization-playground" },
  { number: "02", title: "Attention Walkthrough", description: "Explore how tokens exchange information through self-attention.", status: "IN PROGRESS", href: "https://github.com/dishamehta1995/ai-engineering-note" },
  { number: "03", title: "Sampling Experiments", description: "Observe how decoding parameters change model outputs.", status: "PLANNED", href: "https://github.com/dishamehta1995/ai-engineering-note" },
  { number: "04", title: "Notes-powered RAG", description: "Turn a growing engineering knowledge base into a retrieval system.", status: "PLANNED", href: "https://github.com/dishamehta1995/ai-engineering-note" },
];

export const writingIdeas = [
  "What I learned building a change-aware E2E testing platform",
  "Frontend performance: optimizing what users actually download",
  "Understanding tokenization by building a tokenizer playground",
];
