import { profile } from "@/data/portfolio";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Hero from "./Hero";
import Navbar from "./Navbar";
import ParticleField from "./ParticleField";
import ScrollProgress from "./ScrollProgress";
import Skills from "./Skills";
import ToolFlow from "./ToolFlow";
import Work from "./Work";

export default function MidnightTemplate() {
  return (
    <div className="mn relative flex-1 bg-ink font-sans text-[#ececf3]">
      <ScrollProgress />
      <ParticleField />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ToolFlow />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-10 text-sm text-muted sm:flex-row">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top
            <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
