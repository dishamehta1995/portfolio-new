import type { Metadata } from "next";
import Link from "next/link";
import { HeroExitExperience } from "@/components/avatar/HeroExitExperience";

export const metadata: Metadata = {
  title: "Avatar Animation — Disha Mehta",
  description: "Explore the scroll-controlled avatar animation.",
};

export default function AvatarAnimationPage() {
  return (
    <main id="top">
      <HeroExitExperience />
      <section className="section" id="animation-end">
        <div className="section-kicker"><span>AVATAR EXPERIMENT</span><span>SCROLL STORYBOARD</span></div>
        <div className="contact-content">
          <h2>Thanks for<br /><em>scrolling.</em></h2>
          <Link className="primary-link" href="/">Return to portfolio <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
