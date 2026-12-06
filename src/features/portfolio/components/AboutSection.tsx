import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { CareerJourney } from "./CareerJourney";

export function AboutSection() {
  return (
    <Section className="section about-section" id="about">
      <div className="section-kicker"><span>01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
      <div className="about-grid">
        <h2>I like understanding<br />how things <em>work.</em></h2>
        <div className="about-copy">
          <p className="lead-copy">I’m an engineer with a frontend foundation and a passion for building the systems that make great products possible.</p>
          <p>My work spans enterprise platform engineering, frontend architecture, performance and AI-powered engineering initiatives. I enjoy solving problems beyond individual features — understanding how systems behave, identifying gaps, evaluating trade-offs and building foundations that help engineering teams move faster.</p>
          <p>Outside work, I’m constantly exploring. From understanding how LLMs work to building interactive learning tools and experimenting with AI-powered products, I like turning curiosity into something tangible. I also make time for art and creative experiments.</p>
          <Link className="inline-link" href="https://www.linkedin.com/in/disha-mehta-200449105/" target="_blank" rel="noreferrer" variant="inline">More about my journey on LinkedIn ↗</Link>
        </div>
      </div>
      <CareerJourney />
      {/* Experience snapshot replaced by the scroll-linked career journey. */}
      <div className="experience-strip" hidden>
        <div><span className="strip-label">CURRENTLY</span><strong>Software Engineer II</strong><span>Microsoft · 2025 — Present</span></div>
        <div><span className="strip-label">PREVIOUSLY</span><strong>Senior Engineer</strong><span>Target · 2022 — 2025</span></div>
        <div><span className="strip-label">FOCUSING ON</span><strong>Platforms · AI · Products</strong><span>Learning by building</span></div>
      </div>
    </Section>
  );
}
