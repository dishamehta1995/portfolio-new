"use client";

import { useEffect, useState } from "react";
import { AvatarExperience } from "@/components/avatar/AvatarExperience";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = savedTheme === "dark" || (!savedTheme && prefersDark) ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    setIsDark(nextTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    setIsDark(nextTheme === "dark");
  };

  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href="#">disha<span>.</span></a>
        <span className="nav-note">FRONTEND ENGINEER · CREATIVE DEVELOPER</span>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.8" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z" /></svg>
            )}
          </button>
          <a className="nav-link" href="mailto:hello@mehtadisha.in">Say hello ↗</a>
        </div>
      </nav>

      <section className="hero" id="hero-interaction-region">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
          <h1>Building things<br />for the <em>web.</em></h1>
          <p className="hero-description">
            Hello, I’m Disha — a frontend engineer who enjoys thoughtful
            interfaces and building the systems behind them.
          </p>
          <a className="primary-link" href="mailto:hello@mehtadisha.in">
            Let’s connect <span>↗</span>
          </a>
        </div>

        <div className="avatar-column">
          <AvatarExperience />
        </div>
      </section>

      <footer className="footer">
        <span>DESIGNED WITH CURIOSITY</span>
        <span>BUILT WITH NEXT.JS + GSAP</span>
        <span>© 2026 DISHA MEHTA</span>
      </footer>
    </main>
  );
}
