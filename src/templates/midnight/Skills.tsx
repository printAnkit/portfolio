import Reveal from "@/components/Reveal";
import { aiTools, software } from "@/data/portfolio";
import BrandLogo from "./BrandLogo";
import Heading from "./Heading";

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="mx-auto max-w-6xl px-5 py-32">
        <Heading index="04" eyebrow="Toolkit" title="Software I" accent="work in." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {software.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <div className="group flex items-center gap-5 rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
                <span className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                  <BrandLogo name={s.name} />
                </span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">{s.name}</span>
                    <span className="tabular-nums text-muted">{s.level}%</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="mn-bar h-full rounded-full bg-gradient-to-r from-brand via-rose to-accent"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 font-display text-xl font-semibold tracking-tight">AI tools in my workflow</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {aiTools.map((tool) => (
              <div
                key={tool}
                className="group flex flex-col items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.025] px-4 py-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                <span className="transition-transform duration-500 group-hover:scale-110">
                  <BrandLogo name={tool} size={60} />
                </span>
                <span className="text-sm font-semibold">{tool}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
