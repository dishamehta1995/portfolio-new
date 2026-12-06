import { Section } from "@/components/ui/Section";
import { capabilities } from "../data/portfolio";

export function EngineeringSection() {
  return (
    <Section className="section engineering-section" id="engineering">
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
    </Section>
  );
}
