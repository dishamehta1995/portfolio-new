import { Section } from "@/components/ui/Section";
import { writingIdeas } from "../data/portfolio";

export function WritingSection() {
  return (
    <Section className="section writing-section" id="writing">
      <div className="section-kicker"><span>06</span><span>NOTES FROM THE PROCESS</span></div>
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
    </Section>
  );
}
