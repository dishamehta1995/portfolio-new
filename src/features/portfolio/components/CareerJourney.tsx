"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const WALK_FRAMES = Array.from(
  { length: 6 },
  (_, index) => `/avatars/disha/journey/walk-${String(index + 1).padStart(2, "0")}.webp`,
);

const CAREER = [
  {
    number: "01",
    company: "Microsoft",
    role: "Software Engineer II",
    period: "JULY 2025 — PRESENT",
    intro: "Working on the platform foundations behind Teams Admin Center, enabling multiple product teams to build and ship with confidence.",
    highlights: [
      "Driving platform modernization across shared UI, infrastructure and release engineering",
      "Building change-aware E2E quality systems and AI-powered engineering workflows",
      "Identifying platform gaps and shaping cross-team initiatives",
    ],
  },
  {
    number: "02",
    company: "Target",
    role: "Senior Engineer",
    period: "JULY 2022 — JUNE 2025",
    intro: "Building customer-facing commerce experiences and reusable frontend foundations across Registry and post-purchase journeys.",
    highlights: [
      "Worked across Registry, Lists, Post Purchase, STOF and Deals experiences",
      "Led Lists microsite architecture and configuration-driven UI initiatives",
      "Improved frontend performance through bundle and first-load payload optimization",
    ],
  },
  {
    number: "03",
    company: "Amdocs",
    role: "Software Developer",
    period: "JUNE 2021 — MARCH 2022",
    intro: "Built frontend experiences using React, TypeScript and Redux, working across application development and delivery.",
    highlights: ["React and TypeScript application development", "Frontend implementation and CI/CD workflows"],
  },
  {
    number: "04",
    company: "Media.net",
    role: "UI Developer",
    period: "APRIL 2019 — JUNE 2021",
    intro: "Worked on web products and frontend experiences across browser-based applications and content platforms.",
    highlights: ["Web application and browser-extension development", "WordPress plugin and frontend development"],
  },
  {
    number: "05",
    company: "OST Talent",
    role: "Front-end Developer",
    period: "SEPTEMBER 2018 — MARCH 2019",
    intro: "Focused on responsive web development and bringing interface designs to life.",
    highlights: ["Responsive UI implementation", "Frontend interactions and animation"],
  },
  {
    number: "06",
    company: "Yrals Digital",
    role: "Front-end Developer",
    period: "DECEMBER 2017 — AUGUST 2018",
    intro: "Started building production web interfaces and strengthening the foundations of frontend development.",
    highlights: ["Frontend development", "Responsive web experiences"],
  },
  {
    number: "07",
    company: "Online Becho",
    role: "Software Developer Intern",
    period: "JANUARY 2017 — MAY 2017",
    intro: "My first professional step into software development, learning by contributing to a working product team.",
    highlights: ["Early software development experience"],
  },
];

export function CareerJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [frame, setFrame] = useState(0);
  const [activeCompany, setActiveCompany] = useState("Microsoft");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(motionQuery.matches);
    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px 0px 120px 0px" },
    );
    visibilityObserver.observe(section);

    const milestoneObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleEntries[0]) {
          setActiveCompany(visibleEntries[0].target.getAttribute("data-company") ?? "Microsoft");
        }
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0 },
    );

    section.querySelectorAll<HTMLElement>("[data-company]").forEach((entry) => {
      milestoneObserver.observe(entry);
    });

    return () => {
      visibilityObserver.disconnect();
      milestoneObserver.disconnect();
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (!isVisible || reducedMotion) {
      setIsWalking(false);
      return;
    }

    let pauseTimer = 0;
    const onScroll = () => {
      setIsWalking(true);
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => setIsWalking(false), 720);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(pauseTimer);
      setIsWalking(false);
    };
  }, [isVisible, reducedMotion]);

  useEffect(() => {
    if (!isWalking || reducedMotion) return;
    const frameTimer = window.setInterval(() => {
      setFrame((current) => (current + 1) % WALK_FRAMES.length);
    }, 115);
    return () => window.clearInterval(frameTimer);
  }, [isWalking, reducedMotion]);

  return (
    <section className="career-journey" ref={sectionRef} aria-labelledby="career-journey-title">
      <div className="career-journey-heading">
        <p className="eyebrow">THE PATH SO FAR</p>
        <h3 id="career-journey-title">A journey through <em>engineering.</em></h3>
        <p className="career-journey-intro">
          From building interfaces to shaping the platforms and systems behind them.
          Every step added a new layer to how I think about engineering.
        </p>
      </div>

      <div className="career-journey-layout">
        <div className="career-timeline" aria-label="Professional experience">
          {CAREER.map((item) => (
            <article
              className={`career-entry ${activeCompany === item.company ? "is-active" : ""}`}
              data-company={item.company}
              key={item.company}
            >
              <span className="career-entry-number">{item.number}</span>
              <div className="career-entry-content">
                <p className="career-period">{item.period}</p>
                <h4>{item.company}</h4>
                <p className="career-role">{item.role}</p>
                <p className="career-summary">{item.intro}</p>
                <ul>
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <aside className="career-avatar-rail" aria-label="Animated avatar walking alongside the career timeline">
          <div className="career-avatar-sticky">
            <div className={`career-avatar-stage ${isWalking ? "is-walking" : "is-resting"}`}>
              <Image
                src={WALK_FRAMES[frame]}
                alt="Illustrated avatar walking with a coffee mug"
                width={240}
                height={300}
                priority={false}
                sizes="(max-width: 800px) 180px, 280px"
                className="career-avatar-image"
              />
            </div>
            <div className="career-avatar-caption" aria-live="polite">
              <span className="career-avatar-status-dot" />
              <span>{isWalking ? "On the move" : "Taking a coffee break"}</span>
            </div>
            <p className="career-avatar-company">{activeCompany}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
