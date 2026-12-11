import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Link } from "@/components/ui/Link";
import { HeroExitExperience } from "@/features/avatar";

export const metadata: Metadata = {
  title: "Avatar Animation — Disha Mehta",
  description: "Explore the scroll-controlled avatar animation.",
};

export default function AvatarAnimationPage() {
  return (
    <main id="top">
      <HeroExitExperience />
      <section className="avatar-animation-outro" id="animation-end">
        <div className="avatar-animation-outro__inner">
          <div className="avatar-animation-outro__kicker"><span>AVATAR EXPERIMENT</span><span>SCROLL STORYBOARD</span></div>
          <div className="avatar-animation-outro__content">
            <h2>Thanks for<br /><em>scrolling.</em></h2>
            <Link className="primary-link" href="/" variant="primary">Return to portfolio <span>↗</span></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
