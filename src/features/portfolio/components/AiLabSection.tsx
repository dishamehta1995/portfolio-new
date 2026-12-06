import { experiments } from "../data/portfolio";

export function AiLabSection() {
  return (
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
  );
}
