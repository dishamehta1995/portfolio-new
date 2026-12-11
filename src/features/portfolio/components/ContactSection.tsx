import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";

export function ContactSection() {
  return (
    <Section className="contact-section" id="contact">
      <div className="section-kicker"><span>07</span><span>HAVE SOMETHING INTERESTING IN MIND?</span></div>
      <div className="contact-content">
        <p className="eyebrow"><span className="status-dot" /> OPEN TO GOOD CONVERSATIONS</p>
        <h2>Let’s make<br />something <em>meaningful.</em></h2>
        <Link className="contact-email" href="mailto:dishamehta1995@gmail.com" variant="unstyled">dishamehta1995@gmail.com ↗</Link>
      </div>
      <div className="contact-bottom">
        <span>BASED IN BENGALURU, INDIA</span>
        <div>
          <Link href="https://www.linkedin.com/in/disha-mehta-200449105/" target="_blank" rel="noreferrer" variant="navigation">LINKEDIN ↗</Link>
          <Link href="https://github.com/dishamehta1995" target="_blank" rel="noreferrer" variant="navigation">GITHUB ↗</Link>
          <Link href="mailto:dishamehta1995@gmail.com" variant="navigation">EMAIL ↗</Link>
        </div>
        <Link href="#top" variant="navigation">BACK TO TOP ↑</Link>
      </div>
    </Section>
  );
}
