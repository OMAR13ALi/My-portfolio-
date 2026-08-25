import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SectionShell } from "@/components/layout/SectionShell";
import { About } from "@/components/sections/About";
import { AISystems } from "@/components/sections/AISystems";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Identity } from "@/components/sections/Identity";
import { NetworkLab } from "@/components/sections/NetworkLab";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { SkipLink } from "@/components/ui/SkipLink";
import { TerminalDialogProvider } from "@/components/terminal/TerminalDialog";

export default function HomePage() {
  return (
    <TerminalDialogProvider>
      <SkipLink />
      <Navbar />

      <main id="main-content" className="site-main" tabIndex={-1}>
        <SectionShell
          id="home"
          labelledBy="home-heading"
          topology
        >
          <Hero />
        </SectionShell>

        <SectionShell
          id="identity"
          labelledBy="identity-heading"
          topology
          contentClassName="identity-shell"
        >
          <Identity />
        </SectionShell>

        <SectionShell
          id="work"
          labelledBy="work-heading"
          topology
          contentClassName="projects-shell"
        >
          <Projects />
        </SectionShell>

        <SectionShell
          id="stack"
          labelledBy="stack-heading"
          contentClassName="stack-shell"
        >
          <Stack />
        </SectionShell>

        <SectionShell
          id="network"
          labelledBy="network-heading"
          contentClassName="network-shell"
        >
          <NetworkLab />
        </SectionShell>

        <SectionShell
          id="ai"
          labelledBy="ai-heading"
          topology
          contentClassName="ai-shell"
        >
          <AISystems />
        </SectionShell>

        <SectionShell
          id="experience"
          labelledBy="experience-heading"
          contentClassName="experience-shell"
        >
          <Experience />
        </SectionShell>

        <SectionShell
          id="about"
          labelledBy="about-heading"
          contentClassName="about-shell"
        >
          <About />
        </SectionShell>

        <SectionShell
          id="contact"
          labelledBy="contact-heading"
          topology
          contentClassName="contact-shell"
        >
          <Contact />
        </SectionShell>
      </main>

      <Footer />
    </TerminalDialogProvider>
  );
}
