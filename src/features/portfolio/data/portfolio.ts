import type { Capability, Experiment, Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    number: "01",
    category: "PLATFORM ENGINEERING · MICROSOFT",
    title: "TAC Platform Modernization",
    summary:
      "Evolving the engineering foundation behind Microsoft Teams Admin Center so product teams can build, ship and operate reliably at enterprise scale.",
    outcomes: [
      "Drive platform architecture, shared UI foundations, CI/CD and release engineering across 3+ partner teams",
      "Lead modernization strategy, migration roadmaps and cross-team adoption",
      "Proposed and secured approval for Storybook as a shared component, migration and visual-testing environment",
    ],
    tags: ["Platform Engineering", "React", "Fluent UI", "Storybook"],
    tone: "rose",
  },
  {
    number: "02",
    category: "AI ENGINEERING · MICROSOFT",
    title: "AI-powered engineering workflows",
    summary:
      "Applying agentic workflows to the software development lifecycle, from product discovery and implementation support to automated code review and test maintenance.",
    outcomes: [
      "Designed autonomous Playwright Planner, Generator and Healer agents",
      "Reduced manual test-authoring effort from 30–40% to 5–10% of feature development cycles",
      "Built a PM persona for a multi-agent PM–Design–Developer workflow, supported by repository-grounded RAG",
    ],
    tags: ["AI Agents", "Playwright", "RAG", "Developer Productivity"],
    tone: "sand",
  },
  {
    number: "03",
    category: "QUALITY ENGINEERING · MICROSOFT",
    title: "E2E Quality Engineering Platform",
    summary:
      "Building a change-aware quality platform that makes end-to-end validation more targeted, measurable and enforceable across a large monorepo.",
    outcomes: [
      "Consolidated 11 team-owned configurations into centralized test routing",
      "Reduced PR pipeline jobs by 50% — from 20 to 10 — while expanding validation from 4 to 18 checks",
      "Introduced blocking quality gates and V8/Istanbul coverage reporting, increasing E2E code coverage by 15%",
    ],
    tags: ["Playwright", "CI/CD", "Coverage", "Quality Gates"],
    tone: "lavender",
  },
  {
    number: "04",
    category: "FRONTEND ARCHITECTURE · TARGET",
    title: "Commerce platforms, architecture & performance",
    summary:
      "Building scalable customer-facing commerce experiences through configuration-driven architecture, reusable foundations and performance engineering.",
    outcomes: [
      "Led Lists microsite architecture with Next.js and TypeScript dynamic routing, enabling new Registry types to launch in 1–2 weeks",
      "Drove Config-Driven UI initiatives for Registry and Lists across web and mobile",
      "Reduced JavaScript bundle size by 86% and first-load payload by 79%; cut Post Purchase load times by up to 8 seconds",
    ],
    tags: ["Next.js", "TypeScript", "CDUI", "Performance"],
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
