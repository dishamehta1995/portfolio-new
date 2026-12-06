import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Link } from "@/components/ui/Link";

interface PortfolioHeroProps {
  visual: ReactNode;
}

export function PortfolioHero({ visual }: PortfolioHeroProps) {
  return (
    <section className="portfolio-hero-scene" aria-label="Portfolio introduction">
      <div className="portfolio-hero-scene-content">
        <Header />

        <section className="portfolio-hero" id="hero-interaction-region">
          <div className="portfolio-hero-copy">
            <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
            <h1>Building things<br />for the <em>web.</em></h1>
            <p className="portfolio-hero-description">
              Hello, I’m Disha — a software engineer who enjoys thoughtful interfaces,
              scalable frontend platforms and bringing complex ideas to life.
            </p>
            <div className="portfolio-hero-actions">
              <Link className="primary-link" href="#work" variant="primary">Explore my work <span>↘</span></Link>
              <Link className="text-link" href="#contact" variant="text">Have a project in mind?</Link>
            </div>
            <div className="portfolio-hero-meta">
              <span>FRONTEND ENGINEERING</span><i /> <span>PLATFORM THINKING</span><i /> <span>AI EXPLORATION</span>
            </div>
          </div>
          <div className="portfolio-hero-visual">{visual}</div>
          <span className="portfolio-hero-index">01 — A LITTLE INTRODUCTION</span>
        </section>
      </div>
    </section>
  );
}
