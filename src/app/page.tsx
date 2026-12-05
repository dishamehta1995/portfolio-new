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
            Hello, I’m Disha — a frontend engineer drawn to thoughtful
            interfaces, platform engineering and bringing ideas to life.
          </p>
          <a className="primary-link" href="mailto:hello@mehtadisha.in">
            Let’s connect <span>↗</span>
          </a>
        </div>

        <div className="avatar-column">
          <AvatarExperience />
        </div>

        <aside className="hero-about" aria-label="A little about Disha">
          <p className="about-kicker">A LITTLE ABOUT ME</p>
          <h2>Curious by<br /><em>nature.</em></h2>
          <p className="about-description">
            I turn complex problems into thoughtful, reliable experiences.
            I care about the details people see — and the systems that make
            those experiences work.
          </p>
          <div className="about-focus">
            <span className="about-label">EXPLORING</span>
            <p>Frontend architecture <i>·</i> Developer experience <i>·</i> AI engineering</p>
          </div>
          <div className="about-bottom">
            <a href="https://github.com/dishamehta1995" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="mailto:hello@mehtadisha.in">EMAIL ↗</a>
          </div>
        </aside>
      </section>
    </main>
  );
}
