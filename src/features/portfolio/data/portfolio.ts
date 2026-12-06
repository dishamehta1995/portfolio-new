import type { Capability, Experiment, Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    number: "01",
    category: "PLATFORM ENGINEERING · MICROSOFT",
    title: "Modernizing the TAC engineering platform",
    summary:
      "Strengthening the shared foundations behind Teams Admin Center so multiple engineering teams can build, maintain and release with greater consistency.",
    outcomes: [
      "Driving platform modernization across architecture, shared libraries, CI/CD and the design system",
      "Defining migration roadmaps, dependency planning and adoption across partner teams",
      "Improving UI quality through component standardization and design-library upgrades",
    ],
    tags: ["Platform Architecture", "Fluent UI", "CI/CD", "Design Systems"],
    tone: "rose",
  },
  {
    number: "02",
    category: "AI ENGINEERING · MICROSOFT",
    title: "Bringing AI into the engineering lifecycle",
    summary:
      "Designing agentic workflows that support product discovery, software development, test creation and pull-request review.",
    outcomes: [
      "Built Playwright Planner, Generator and Healer agents for test planning, generation and failure analysis",
      "Reduced manual test-authoring effort from 30–40% to 5–10% of feature development cycles",
      "Developed a PM persona for a PM–Design–Developer workflow and an AI-powered PR review agent",
    ],
    tags: ["AI Agents", "Playwright", "RAG", "Developer Productivity"],
    tone: "sand",
  },
  {
    number: "03",
    category: "QUALITY ENGINEERING · MICROSOFT",
    title: "Engineering a change-aware quality platform",
    summary:
      "Making end-to-end validation more targeted and enforceable across the Teams Admin Center monorepo.",
    outcomes: [
      "Consolidated 11 team-owned configurations into centralized test routing",
      "Reduced PR pipeline jobs by 50% — from 20 to 10 — while expanding validation coverage",
      "Introduced blocking quality gates and V8/Istanbul reporting, increasing E2E code coverage by 15%",
    ],
    tags: ["Playwright", "CI/CD", "Coverage", "Quality Gates"],
    tone: "lavender",
  },
  {
    number: "04",
    category: "CONFIG-DRIVEN COMMERCE · TARGET",
    title: "Making commerce experiences configurable",
    summary:
      "Building more flexible customer-facing experiences through configuration-driven UI and resilient integration patterns across Registry and Lists.",
    outcomes: [
      "Led CDUI initiatives using dynamic data contracts and feature-flagged integrations",
      "Helped reduce engineering dependency for cross-platform, business-led experience launches",
      "Contributed to sponsored-content architecture supporting Target's monetization initiatives",
    ],
    tags: ["Config-Driven UI", "Kotlin", "Web & Mobile", "Architecture"],
    tone: "mint",
  },
  {
    number: "05",
    category: "FRONTEND ARCHITECTURE · TARGET",
    title: "Building reusable commerce foundations",
    summary:
      "Creating frontend architecture that makes new customer journeys easier to launch and maintain across Target's commerce platforms.",
    outcomes: [
      "Architected the Lists microsite, including its foundations, design system, build pipelines and CI/CD",
      "Designed Next.js and TypeScript dynamic routing for Registry, enabling new types to launch in 1–2 weeks",
      "Led College List Assist, integrating college-specific checklist data for the Back to College experience",
    ],
    tags: ["Next.js", "TypeScript", "API Contracts", "Microsites"],
    tone: "rose",
  },
  {
    number: "06",
    category: "PERFORMANCE & OBSERVABILITY · TARGET",
    title: "Making frontend performance measurable",
    summary:
      "Improving the speed and observability of customer-facing experiences through performance engineering and frontend instrumentation.",
    outcomes: [
      "Reduced JavaScript bundle size by 86% and first-load payload by 79%",
      "Cut Post Purchase load times by up to 8 seconds and improved rendering performance by approximately 19%",
      "Led OpenTelemetry instrumentation across critical top-of-funnel and Deals flows",
    ],
    tags: ["Performance", "Core Web Vitals", "OpenTelemetry", "Monitoring"],
    tone: "sand",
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
