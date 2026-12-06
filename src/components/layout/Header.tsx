import { Link } from "@/components/ui/Link";
import { ThemeToggle } from "@/features/theme";
import "./layout.css";

export interface HeaderProps {
  sectionPrefix?: string;
}

export function Header({ sectionPrefix = "" }: HeaderProps) {
  return (
    <nav className="topbar" aria-label="Main navigation">
      <a className="wordmark" href={`${sectionPrefix}#top`}>disha<span>.</span></a>
      <div className="nav-center">
        <Link href={`${sectionPrefix}#about`} variant="navigation">ABOUT</Link>
        <Link href={`${sectionPrefix}#work`} variant="navigation">WORK</Link>
        <Link href={`${sectionPrefix}#engineering`} variant="navigation">ENGINEERING</Link>
        <Link href={`${sectionPrefix}#ai-lab`} variant="navigation">AI LAB</Link>
        <Link href={`${sectionPrefix}#writing`} variant="navigation">WRITING</Link>
        <Link href="/avatar-animation" variant="navigation">AVATAR ANIMATION</Link>
      </div>
      <div className="nav-actions">
        <ThemeToggle />
        <Link className="nav-link" href={`${sectionPrefix}#contact`} variant="navigation">LET’S TALK ↗</Link>
      </div>
    </nav>
  );
}
