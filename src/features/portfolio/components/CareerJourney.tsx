"use client";

import { useEffect, useRef, useState } from "react";

const CAREER = [
  { number:"01", company:"Microsoft", role:"Software Engineer II", period:"JUL 2025 — PRESENT", intro:"Platform engineering for Teams Admin Center, supporting the shared foundations used by multiple product teams.", highlights:["Driving platform modernization across shared UI, infrastructure and release engineering","Building change-aware E2E quality systems and AI-powered engineering workflows","Identifying platform gaps and shaping cross-team initiatives"] },
  { number:"02", company:"Target", role:"Senior Engineer", period:"JUL 2022 — JUN 2025", intro:"Customer-facing commerce experiences and reusable frontend foundations across Registry and post-purchase journeys.", highlights:["Worked across Registry, Lists, Post Purchase, STOF and Deals","Led Lists microsite architecture and configuration-driven UI initiatives","Reduced JavaScript bundle size by 86% and first-load payload by 79%"] },
  { number:"03", company:"Amdocs", role:"Software Developer", period:"JUN 2021 — MAR 2022", intro:"Frontend application development with React, TypeScript and Redux.", highlights:["React and TypeScript application development","Frontend implementation and delivery workflows"] },
  { number:"04", company:"Media.net", role:"UI Developer", period:"APR 2019 — JUN 2021", intro:"Web products and frontend experiences across browser-based applications and content platforms.", highlights:["Web application and browser-extension development","WordPress plugin and frontend development"] },
  { number:"05", company:"OST Talent", role:"Front-end Developer", period:"SEP 2018 — MAR 2019", intro:"Responsive web development and bringing interface designs to life.", highlights:["Responsive UI implementation","Frontend interactions and animation"] },
  { number:"06", company:"Yrals Digital", role:"Front-end Developer", period:"DEC 2017 — AUG 2018", intro:"Building production web interfaces and strengthening frontend fundamentals.", highlights:["Frontend development","Responsive web experiences"] },
  { number:"07", company:"Online Becho", role:"Software Developer Intern", period:"JAN 2017 — MAY 2017", intro:"My first professional step into software development, learning by contributing to a working product team.", highlights:["Early software development experience"] },
];

const WALK_FRAMES = [0, 1, 2];

export function CareerJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 801px)");
    const update = () => { setReducedMotion(motion.matches); setIsDesktop(desktop.matches); };
    update();
    motion.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); desktop.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !sectionRef.current || !trackRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const track = trackRef.current!;
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => "+=" + getDistance(),
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(CAREER.length - 1, Math.floor(self.progress * CAREER.length));
              setActiveIndex(index);
              setIsWalking(self.getVelocity() > 15);
            },
            onScrubComplete: () => setIsWalking(false),
          },
        });
      }, sectionRef);
      ScrollTrigger.refresh();
    };
    void setup();
    return () => { cancelled = true; context?.revert(); };
  }, [isDesktop, reducedMotion]);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;
    const onScrollEnd = () => setIsWalking(false);
    window.addEventListener("scrollend", onScrollEnd);
    return () => window.removeEventListener("scrollend", onScrollEnd);
  }, [isDesktop, reducedMotion]);

  const active = CAREER[activeIndex];

  return (
    <section className={`career-journey ${isDesktop && !reducedMotion ? "career-journey-pinned" : "career-journey-static"}`} ref={sectionRef} aria-labelledby="career-journey-title">
      <div className="career-journey-heading">
        <p className="eyebrow">THE PATH SO FAR</p>
        <h3 id="career-journey-title">A journey through <em>engineering.</em></h3>
        <p className="career-journey-intro">From building interfaces to shaping the platforms and systems behind them. Every step added a new layer to how I think about engineering.</p>
      </div>

      <div className="career-journey-viewport">
        <div className="career-journey-track" ref={trackRef}>
          <div className="career-track-line" aria-hidden="true" />
          {CAREER.map((item, index) => (
            <article className={`career-stop ${activeIndex === index ? "is-active" : ""}`} key={item.company} aria-current={activeIndex === index ? "step" : undefined}>
              <div className="career-stop-top">
                <span className="career-stop-number">{item.number}</span>
                <span className="career-period">{item.period}</span>
              </div>
              <h4>{item.company}</h4>
              <p className="career-role">{item.role}</p>
              <p className="career-summary">{item.intro}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </article>
          ))}
        </div>
        {isDesktop && !reducedMotion && (
          <div className={`career-avatar-walker ${isWalking ? "is-walking" : ""}`} ref={avatarRef} aria-hidden="true">
            <div className="career-avatar-sprite" />
            <span className="career-avatar-label">{active.company}</span>
          </div>
        )}
      </div>

      <div className="career-journey-footer">
        <span>{active.period}</span>
        <span className="career-progress" aria-label={`Career milestone ${activeIndex + 1} of ${CAREER.length}`}>
          <span style={{ width: `${((activeIndex + 1) / CAREER.length) * 100}%` }} />
        </span>
        <span>{String(activeIndex + 1).padStart(2, "0")} / {String(CAREER.length).padStart(2, "0")}</span>
      </div>

      <div className="career-mobile-list">
        {CAREER.map((item) => (
          <article className="career-mobile-stop" key={item.company}>
            <p className="career-period">{item.period}</p><h4>{item.company}</h4><p className="career-role">{item.role}</p><p className="career-summary">{item.intro}</p>
            <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
