import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { projects } from "../data/portfolio";
import { WorkDeskScene } from "./WorkDeskScene";

export function WorkSection() {
  return (
    <Section className="section work-section" id="work">
      <div className="section-kicker"><span>02</span><span>SELECTED WORK</span></div>
      <div className="section-heading-row">
        <h2>Work with<br /><em>real impact.</em></h2>
        <p>
          A selection of engineering initiatives across enterprise platforms,
          AI-powered workflows, quality engineering, commerce and independently
          built products.
        </p>
      </div>
      <WorkDeskScene />
      <div className="work-desk-spacer" aria-hidden="true" />
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.tone}`} key={project.number}>
            <div className="project-topline"><span>{project.number} / FEATURED WORK</span><span>{project.category}</span></div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul>{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
              {project.href && (
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                  View source on GitHub ↗
                </a>
              )}
            </div>
            <div className="tag-row">{project.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
          </article>
        ))}
      </div>
      <p className="section-footnote">
        A mix of professional initiatives at Microsoft and Target, and independently
        built products. Detailed case studies will explore the problems, architecture
        decisions, implementation and impact behind each project.
      </p>
    </Section>
  );
}
