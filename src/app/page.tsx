import { HomeHero } from "@/features/avatar";
import {
  AboutSection,
  AiLabSection,
  ContactSection,
  EngineeringSection,
  WorkSection,
  WritingSection,
} from "@/features/portfolio";

export default function Home() {
  return (
    <main className="page-shell" id="top">
      <HomeHero />
      <AboutSection />
      <WorkSection />
      <EngineeringSection />
      <AiLabSection />
      <WritingSection />
      <ContactSection />
    </main>
  );
}
