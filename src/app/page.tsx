import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { AvatarExperience } from "@/features/avatar";
import {
  AboutSection,
  AiLabSection,
  ContactSection,
  EngineeringSection,
  PortfolioHero,
  WorkSection,
  WritingSection,
} from "@/features/portfolio";

export default function Home() {
  return (
    <Container as="main" className="page-shell" id="top">
      <PortfolioHero visual={<AvatarExperience />} />
      <AboutSection />
      <WorkSection />
      <EngineeringSection />
      <AiLabSection />
      <WritingSection />
      <ContactSection />
      <Footer />
    </Container>
  );
}
