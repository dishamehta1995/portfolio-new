import type { Capability, Experiment, Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    number: "01",
    category: "PLATFORM ENGINEERING · MICROSOFT",
    title: "Modernizing the Teams Admin Center platform",
    summary:
      "Driving platform modernization for Microsoft Teams Admin Center, an enterprise administration suite serving millions of tenant organizations, while strengthening the foundations shared by partner engineering teams.",
    outcomes: [
      "Lead platform engineering across architecture, CI/CD, shared libraries and the design system; define modernization roadmaps, dependency governance and cross-team adoption",
      "Improved UX/Craft quality scores by 35% in Manage Teams and 7% in Settings & Policies through component standardization and design-library upgrades",
    ],
    tags: ["Platform Architecture", "Fluent UI", "CI/CD", "Design Systems"],
    tone: "rose",
  },
  {
    number: "02",
    category: "AI ENGINEERING · MICROSOFT",
    title: "Bringing AI into the engineering lifecycle",
    summary:
      "Building AI-powered workflows across test engineering, product discovery and code review to reduce repetitive work and connect product intent with implementation.",
    outcomes: [
      "Architected Playwright Planner, Generator and Healer agents for test planning, generation, failure analysis and self-healing",
      "Reduced manual test-authoring effort from 30–40% to 5–10% of feature development cycles",
      "Built a PM persona for a multi-agent PM–Design–Developer workflow, with structured product discovery, PRD generation and repository-grounded RAG; deployed an AI PR review agent across the TAC monorepo",
    ],
    tags: ["AI Agents", "Playwright", "RAG", "Developer Productivity"],
    tone: "sand",
  },
  {
    number: "03",
    category: "QUALITY ENGINEERING · MICROSOFT",
    title: "Engineering a change-aware quality platform",
    summary:
      "Making end-to-end validation more targeted, measurable and enforceable across the Teams Admin Center monorepo.",
    outcomes: [
      "Consolidated 11 team-owned configurations into centralized, change-aware Playwright test routing",
      "Reduced PR pipeline jobs by 50% — from 20 to 10 — while expanding validation checks",
      "Rolled out blocking quality gates and V8/Istanbul coverage reporting, increasing E2E code coverage by 15%",
    ],
    tags: ["Playwright", "CI/CD", "Coverage", "Quality Gates"],
    tone: "lavender",
  },
  {
    number: "04",
    category: "CONFIG-DRIVEN COMMERCE · TARGET",
    title: "Making commerce experiences configurable",
    summary:
      "Enabling more flexible, cross-platform Registry and Lists experiences through configuration-driven UI and resilient integration patterns.",
    outcomes: [
      "Led Config-Driven UI (CDUI) initiatives across web and mobile, using dynamic data contracts to support faster business-led launches with less engineering dependency",
      "Designed resilient, feature-flagged integrations that replaced legacy ad-server calls and supported growth in sponsored-content ad-revenue yield",
    ],
    tags: ["Config-Driven UI", "Kotlin", "Web & Mobile", "Monetization"],
    tone: "mint",
  },
  {
    number: "05",
    category: "FRONTEND ARCHITECTURE · TARGET",
    title: "Building reusable commerce foundations",
    summary:
      "Creating frontend foundations that make new customer journeys easier to launch and maintain across Target's commerce platforms.",
    outcomes: [
      "Architected and led end-to-end development of the Lists microsite, establishing its architecture, design system, build pipelines and CI/CD",
      "Designed a Next.js and TypeScript dynamic-routing framework for Registry, enabling new types to launch in 1–2 weeks through configuration-driven pages and streamlined API contracts",
      "Led College List Assist for Back to College, integrating college-specific checklist data through APIs",
    ],
    tags: ["Next.js", "TypeScript", "API Contracts", "Microsites"],
    tone: "rose",
  },
  {
    number: "06",
    category: "PERFORMANCE & OBSERVABILITY · TARGET",
    title: "Making frontend performance measurable",
    summary:
      "Improving customer-facing experience speed and visibility through performance engineering, rendering optimization and frontend instrumentation.",
    outcomes: [
      "Reduced JavaScript bundle size by 86% and first-load JavaScript payload by 79% through bundle analysis, tree-shaking, lazy loading and code splitting",
      "Cut Post Purchase load times by up to 8 seconds and improved rendering performance by approximately 19%",
      "Led OpenTelemetry instrumentation across critical top-of-funnel and Deals flows for granular tracing and performance monitoring",
    ],
    tags: ["Performance", "Core Web Vitals", "OpenTelemetry", "Monitoring"],
    tone: "sand",
  },
  {
    number: "07",
    category: "PERSONAL PRODUCT · DESKTOP APP",
    title: "Water Assistant",
    summary:
      "A quiet desktop companion that makes hydration reminders more engaging through an animated, customizable avatar.",
    outcomes: [
      "Built configurable reminders with active days and hours, snoozing, and tray or menu-bar controls",
      "Added custom avatar support through user-uploaded sprite sheets, with preferences and avatar data stored locally",
      "Prepared preview installers for macOS and Windows, with automated release checks and packaged-app smoke tests",
    ],
    tags: ["Electron", "React", "TypeScript", "Desktop App", "Animation"],
    tone: "lavender",
    href: "https://github.com/dishamehta1995/water-assistant",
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
