import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";

export function AboutSection() {
  return (
    <Section className="section about-section" id="about">
      <div className="section-kicker"><span>02</span><span>THE PERSON BEHIND THE PIXELS</span></div>
      <div className="about-grid">
        <h2>I like understanding<br />how things <em>work.</em></h2>
        <div className="about-copy">
          <p className="lead-copy">I’m a software engineer with a frontend foundation and a growing focus on the systems that make great products possible.</p>
          <p>I’ve worked on customer-facing experiences, frontend performance, platform modernization and quality engineering. I enjoy moving between the details of an interface and the architecture underneath it — understanding constraints, making thoughtful trade-offs and building things that help other engineers move faster.</p>
          <p>Outside of work, I’m exploring AI engineering through hands-on projects, keeping a learning journal, and making time for art and creative experiments.</p>
          <Link className="inline-link" href="https://www.linkedin.com/in/disha-mehta-200449105/" target="_blank" rel="noreferrer" variant="inline">More about my journey on LinkedIn ↗</Link>
        </div>
      </div>
      <div className="experience-strip">
        <div><span className="strip-label">CURRENTLY</span><strong>Software Engineer II</strong><span>Microsoft · 2025 — Present</span></div>
        <div><span className="strip-label">PREVIOUSLY</span><strong>Senior Engineer</strong><span>Target · 2022 — 2025</span></div>
        <div><span className="strip-label">FOCUSING ON</span><strong>Frontend → Platforms → AI</strong><span>Learning by building</span></div>
      </div>
    </Section>
  );
}
