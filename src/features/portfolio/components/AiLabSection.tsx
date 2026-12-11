import { Section } from "@/components/ui/Section";
import { Link } from "@/components/ui/Link";
import { experiments } from "../data/portfolio";

export function AiLabSection() {
  return (
    <Section className="section ai-section" id="ai-lab">
      <div className="section-kicker"><span>05</span><span>LEARNING IN PUBLIC</span></div>
      <div className="ai-heading">
        <div><p className="eyebrow"><span className="status-dot" /> A WORK IN PROGRESS</p><h2>The AI<br /><em>engineering lab.</em></h2></div>
        <p>I’m learning how modern language models work by studying the fundamentals, building small experiments and documenting what I discover along the way.</p>
      </div>
      <div className="experiment-list">
        {experiments.map((item) => (
          <Link className="experiment-row" href={item.href} target="_blank" rel="noreferrer" key={item.number} variant="unstyled">
            <span className="experiment-number">{item.number}</span>
            <div className="experiment-main"><h3>{item.title}</h3><p>{item.description}</p></div>
            <span className={`experiment-status ${item.status === "BUILT" ? "complete" : ""}`}>{item.status}</span>
            <span className="experiment-arrow">↗</span>
          </Link>
        ))}
      </div>
      <div className="ai-bottom"><span>16-WEEK LEARNING ROADMAP</span><Link className="inline-link" href="https://github.com/dishamehta1995/ai-engineering-note" target="_blank" rel="noreferrer" variant="inline">Explore notes & code on GitHub ↗</Link></div>
    </Section>
  );
}
