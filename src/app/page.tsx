import { AvatarExperience } from "@/components/avatar/AvatarExperience";

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href="#">disha<span>.</span></a>
        <span className="nav-note">FRONTEND ENGINEER · CREATIVE DEVELOPER</span>
        <a className="nav-link" href="mailto:hello@mehtadisha.in">Say hello ↗</a>
      </nav>

      <section className="hero" id="hero-interaction-region">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
          <h1>Building things<br />for the <em>web.</em></h1>
          <p className="hero-description">
            Hello, I’m Disha — a frontend engineer who loves thoughtful
            interfaces, platform engineering and bringing ideas to life.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="mailto:hello@mehtadisha.in">Let’s connect <span>↗</span></a>
            <span className="scroll-note">SCROLL TO EXPLORE ↓</span>
          </div>
        </div>

        <div className="avatar-column">
          <AvatarExperience />
          <p className="avatar-caption">A little hello from my corner of the web.</p>
        </div>

        <aside className="hero-about" aria-label="A little about Disha">
          <p className="about-kicker">THE PERSON BEHIND THE PIXELS</p>
          <h2>A little<br /><em>about me.</em></h2>
          <p className="about-description">
            I turn complex problems into thoughtful, reliable experiences.
            I enjoy working across the frontend stack — from the details of
            an interface to the systems and tooling that keep it running.
          </p>

          <div className="about-divider" />

          <div className="about-focus">
            <span className="about-label">CURRENTLY INTO</span>
            <ul>
              <li>Frontend architecture</li>
              <li>Developer experience</li>
              <li>AI engineering</li>
            </ul>
          </div>

          <div className="about-bottom">
            <a href="https://github.com/dishamehta1995" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="mailto:hello@mehtadisha.in">EMAIL ↗</a>
          </div>
        </aside>

        <div className="hero-index">01 / INTRODUCTION</div>
      </section>

      <footer className="footer">
        <span>DESIGNED WITH CURIOSITY</span>
        <span>BUILT WITH NEXT.JS + GSAP</span>
        <span>© 2026 DISHA MEHTA</span>
      </footer>
    </main>
  );
}
