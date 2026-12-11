"use client";

import { useEffect } from "react";

const TEXT_TARGETS = [
  ".portfolio-hero-copy > .eyebrow",
  ".portfolio-hero-copy > h1",
  ".portfolio-hero-description",
  ".portfolio-hero-meta",
  ".section-kicker",
  ".about-grid > h2",
  ".about-copy > p",
  ".career-journey-heading > h3",
  ".career-journey-intro",
  ".section-heading-row > h2",
  ".section-heading-row > p",
  ".project-content > h3",
  ".project-content > p",
  ".project-content > ul",
  ".capability-item > h3",
  ".capability-item > p",
  ".principles > p",
  ".ai-heading .eyebrow",
  ".ai-heading h2",
  ".ai-heading > p",
  ".experiment-main > h3",
  ".experiment-main > p",
  ".writing-row > h3",
  ".contact-content > .eyebrow",
  ".contact-content > h2",
].join(", ");

export function ScrollTextMotion() {
  useEffect(() => {
    const root = document.getElementById("top");
    if (!root) return;

    let cancelled = false;
    let media: ReturnType<typeof import("gsap").gsap.matchMedia> | undefined;
    const elements = Array.from(root.querySelectorAll<HTMLElement>(TEXT_TARGETS));
    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        elements.forEach((element) => {
          element.classList.add("portfolio-scroll-text");
          const settings = {
            trigger: element,
            scrub: 0.2,
            refreshPriority: -2,
            invalidateOnRefresh: true,
          };
          gsap.fromTo(element, {
            "--scroll-text-opacity": 0,
            "--scroll-text-y": "12px",
          }, {
            "--scroll-text-opacity": 1,
            "--scroll-text-y": "0px",
            ease: "none",
            scrollTrigger: {
              ...settings,
              start: "top 94%",
              end: "top 80%",
            },
          });
          // Career keeps its heading on screen throughout the horizontal timeline.
          if (element.closest(".career-journey")) return;

          gsap.fromTo(element, {
            "--scroll-text-opacity": 1,
            "--scroll-text-y": "0px",
          }, {
            "--scroll-text-opacity": 0,
            "--scroll-text-y": "-8px",
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              ...settings,
              start: "bottom 20%",
              end: "bottom 6%",
            },
          });
        });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        return () => elements.forEach((element) => element.classList.remove("portfolio-scroll-text"));
      }, root);
    };

    void setup().catch((error: unknown) => {
      media?.revert();
      elements.forEach((element) => element.classList.remove("portfolio-scroll-text"));
      console.error("Could not initialize scroll text animations.", error);
    });

    return () => {
      cancelled = true;
      media?.revert();
    };
  }, []);

  return null;
}
