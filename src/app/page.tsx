import { AvatarExperience } from "@/components/avatar/AvatarExperience";
import { ThemeToggle } from "@/components/theme-toggle";
import { AvatarScrollTransition } from "@/components/avatar/AvatarScrollTransition";

const projects = [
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

const capabilities = [
  { title: "Frontend engineering", detail: "React · Next.js · TypeScript · JavaScript · CSS" },
  { title: "Platform & architecture", detail: "Microfrontends · Design systems · Module Federation · API architecture" },
  { title: "Quality & reliability", detail: "Playwright · Cypress · CI/CD · Observability · Test strategy" },
  { title: "AI engineering", detail: "LLM fundamentals · Tokenization · Embeddings · RAG · Agents" },
];

const experiments = [
  { number: "01", title: "Tokenization Playground", description: "Compare how different model tokenizers split the same input.", status: "BUILT", href: "https://github.com/dishamehta1995/ai-engineering-note/tree/main/projects/tokenization-playground" },
  { number: "02", title: "Attention Walkthrough", description: "Explore how tokens exchange information through self-attention.", status: "IN PROGRESS", href: "https://github.com/dishamehta1995/ai-engineering-note" },
  { number: "03", title: "Sampling Experiments", description: "Observe how decoding parameters change model outputs.", status: "PLANNED", href: "https://github.com/dishamehta1995/ai-engineering-note" },
  { number: "04", title: "Notes-powered RAG", description: "Turn a growing engineering knowledge base into a retrieval system.", status: "PLANNED", href: "https://github.com/dishamehta1995/ai-engineering-note" },
];

const writingIdeas = [
  "What I learned building a change-aware E2E testing platform",
  "Frontend performance: optimizing what users actually download",
  "Understanding tokenization by building a tokenizer playground",
];

export default function Home() {
  return (
    <main className="page-shell" id="top">
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href="#top">disha<span>.</span></a>
        <div className="nav-center">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#engineering">ENGINEERING</a>
          <a href="#ai-lab">AI LAB</a>
          <a href="#writing">WRITING</a>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-link" href="#contact">LET’S TALK ↗</a>
        </div>
      </nav>

      <section className="hero" id="hero-interaction-region">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
          <h1>Building things<br />for the <em>web.</em></h1>
          <p className="hero-description">
            Hello, I’m Disha — a software engineer who enjoys thoughtful interfaces,
            scalable frontend platforms and bringing complex ideas to life.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#work">Explore my work <span>↘</span></a>
            <a className="text-link" href="#contact">Have a project in mind?</a>
          </div>
          <div className="hero-meta">
            <span>FRONTEND ENGINEERING</span><i /> <span>PLATFORM THINKING</span><i /> <span>AI EXPLORATION</span>
          </div>
        </div>
        <div className="avatar-column"><AvatarExperience /></div>
        <span className="hero-index">01 — A LITTLE INTRODUCTION</span>
      </section>

      <AvatarScrollTransition />

      <section className="section about-section" id="about">
        <div className="section-kicker"><span>01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
        <div className="about-grid">
          <h2>I like understanding<br />how things <em>work.</em></h2>
          <div className="about-copy">
            <p className="lead-copy">I’m a software engineer with a frontend foundation and a growing focus on the systems that make great products possible.</p>
            <p>I’ve worked on customer-facing experiences, frontend performance, platform modernization and quality engineering. I enjoy moving between the details of an interface and the architecture underneath it — understanding constraints, making thoughtful trade-offs and building things that help other engineers move faster.</p>
            <p>Outside of work, I’m exploring AI engineering through hands-on projects, keeping a learning journal, and making time for art and creative experiments.</p>
            <a className="inline-link" href="https://www.linkedin.com/in/disha-mehta-200449105/" target="_blank" rel="noreferrer">More about my journey on LinkedIn ↗</a>
          </div>
        </div>
        <div className="experience-strip">
          <div><span className="strip-label">CURRENTLY</span><strong>Software Engineer II</strong><span>Microsoft · 2025 — Present</span></div>
          <div><span className="strip-label">PREVIOUSLY</span><strong>Senior Engineer</strong><span>Target · 2022 — 2025</span></div>
          <div><span className="strip-label">FOCUSING ON</span><strong>Frontend → Platforms → AI</strong><span>Learning by building</span></div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-kicker"><span>02</span><span>SELECTED WORK</span></div>
        <div className="section-heading-row">
          <h2>Work with<br /><em>real impact.</em></h2>
          <p>A selection of problems I’ve worked on across product engineering, platform infrastructure and personal exploration.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.tone}`} key={project.number}>
              <div className="project-topline"><span>{project.number} / CASE STUDY</span><span>{project.category}</span></div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul>{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
              </div>
              <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
        <p className="section-footnote">Detailed case studies, architecture diagrams and implementation notes are coming next.</p>
      </section>

      <section className="section engineering-section" id="engineering">
        <div className="section-kicker"><span>03</span><span>HOW I THINK ABOUT ENGINEERING</span></div>
        <div className="section-heading-row">
          <h2>Beyond the<br /><em>interface.</em></h2>
          <p>I care about the quality of the system around the feature: how it’s built, tested, observed, documented and evolved.</p>
        </div>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <div className="capability-item" key={item.title}>
              <span className="capability-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="capability-arrow">↗</span>
            </div>
          ))}
        </div>
        <div className="principles">
          <span className="strip-label">A FEW ENGINEERING PRINCIPLES</span>
          <p>Understand the system before changing it. Optimize for the user and the team. Make quality visible. Prefer boring, reliable solutions — and measure the impact.</p>
        </div>
      </section>

      <section className="section ai-section" id="ai-lab">
        <div className="section-kicker"><span>04</span><span>LEARNING IN PUBLIC</span></div>
        <div className="ai-heading">
          <div><p className="eyebrow"><span className="status-dot" /> A WORK IN PROGRESS</p><h2>The AI<br /><em>engineering lab.</em></h2></div>
          <p>I’m learning how modern language models work by studying the fundamentals, building small experiments and documenting what I discover along the way.</p>
        </div>
        <div className="experiment-list">
          {experiments.map((item) => (
            <a className="experiment-row" href={item.href} target="_blank" rel="noreferrer" key={item.number}>
              <span className="experiment-number">{item.number}</span>
              <div className="experiment-main"><h3>{item.title}</h3><p>{item.description}</p></div>
              <span className={`experiment-status ${item.status === "BUILT" ? "complete" : ""}`}>{item.status}</span>
              <span className="experiment-arrow">↗</span>
            </a>
          ))}
        </div>
        <div className="ai-bottom"><span>16-WEEK LEARNING ROADMAP</span><a className="inline-link" href="https://github.com/dishamehta1995/ai-engineering-note" target="_blank" rel="noreferrer">Explore notes & code on GitHub ↗</a></div>
      </section>

      <section className="section writing-section" id="writing">
        <div className="section-kicker"><span>05</span><span>NOTES FROM THE PROCESS</span></div>
        <div className="section-heading-row">
          <h2>Things I’m<br /><em>thinking about.</em></h2>
          <p>Ideas, lessons and technical deep-dives I want to write down as I learn and build.</p>
        </div>
        <div className="writing-list">
          {writingIdeas.map((idea, index) => (
            <article className="writing-row" key={idea}>
              <span>0{index + 1}</span><h3>{idea}</h3><span className="writing-state">DRAFT IDEA</span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-kicker"><span>06</span><span>HAVE SOMETHING INTERESTING IN MIND?</span></div>
        <div className="contact-content">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO GOOD CONVERSATIONS</p>
          <h2>Let’s make<br />something <em>meaningful.</em></h2>
          <a className="contact-email" href="mailto:hello@mehtadisha.in">hello@mehtadisha.in ↗</a>
        </div>
        <div className="contact-bottom">
          <span>BASED IN BENGALURU, INDIA</span>
          <div><a href="https://www.linkedin.com/in/disha-mehta-200449105/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/dishamehta1995" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="mailto:hello@mehtadisha.in">EMAIL ↗</a></div>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </section>

      <footer className="footer">
        <span>DESIGNED WITH CURIOSITY</span>
        <span>BUILT WITH NEXT.JS + GSAP</span>
        <span>© 2026 DISHA MEHTA</span>
      </footer>
    </main>
  );
}
