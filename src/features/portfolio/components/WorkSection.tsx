import { projects } from "../data/portfolio";

export function WorkSection() {
  return (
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
  );
}
