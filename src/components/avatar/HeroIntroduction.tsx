import { AvatarExperience } from "@/components/avatar/AvatarExperience";
import { ThemeToggle } from "@/components/theme-toggle";

interface HeroIntroductionProps {
  sectionPrefix?: string;
  modeControl?: React.ReactNode;
}

export function HeroIntroduction({
  sectionPrefix = "",
  modeControl,
}: HeroIntroductionProps) {
  return (
    <div className="hero-scene-content">
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href={`${sectionPrefix}#top`}>disha<span>.</span></a>
        <div className="nav-center">
          <a href={`${sectionPrefix}#about`}>ABOUT</a>
          <a href={`${sectionPrefix}#work`}>WORK</a>
          <a href={`${sectionPrefix}#engineering`}>ENGINEERING</a>
          <a href={`${sectionPrefix}#ai-lab`}>AI LAB</a>
          <a href={`${sectionPrefix}#writing`}>WRITING</a>
          <a href="/avatar-animation">AVATAR ANIMATION</a>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-link" href={`${sectionPrefix}#contact`}>LET’S TALK ↗</a>
        </div>
      </nav>

      <section className="hero" id="hero-interaction-region">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
          <h1>Building things<br />for the <em>web.</em></h1>
          <p className="hero-description">
            Hello, I’m Disha — a software engineer who enjoys thoughtful interfaces,
            scalable frontend platforms and bringing complex ideas to life.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href={`${sectionPrefix}#work`}>Explore my work <span>↘</span></a>
            <a className="text-link" href={`${sectionPrefix}#contact`}>Have a project in mind?</a>
          </div>
          <div className="hero-meta">
            <span>FRONTEND ENGINEERING</span><i /> <span>PLATFORM THINKING</span><i /> <span>AI EXPLORATION</span>
          </div>
        </div>
        <div className="avatar-column"><AvatarExperience /></div>
        <span className="hero-index">01 — A LITTLE INTRODUCTION</span>
      </section>

      {modeControl}
    </div>
  );
}
