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
            <h1>Engineering at<br />scale. Building<br /><em>beyond it.</em></h1>
            <p className="portfolio-hero-description">
              I’m Disha — an engineer, technical leader and independent builder.
              I work on large-scale platforms, explore emerging technologies and
              turn complex ideas into products.
            </p>
            <div className="portfolio-hero-actions">
              <Link className="primary-link" href="#work" variant="primary">Explore my work <span>↘</span></Link>
              <Link className="text-link" href="#contact" variant="text">Have a project in mind?</Link>
            </div>
            <div className="portfolio-hero-meta">
              <span>PLATFORM & SYSTEMS</span><i /> <span>AI ENGINEERING</span><i /> <span>PRODUCT BUILDING</span><i /> <span>TECHNICAL LEADERSHIP</span>
            </div>
          </div>
          <div className="portfolio-hero-visual">{visual}</div>
          <span className="portfolio-hero-index">01 — A LITTLE INTRODUCTION</span>
        </section>
      </div>
    </section>
  );
}
