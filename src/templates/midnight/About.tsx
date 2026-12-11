import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { profile, services } from "@/data/portfolio";
import Heading from "./Heading";
import Scene from "./Scene";

export default function About() {
  const [lead, ...rest] = profile.about;
  const words = lead.split(" ");

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-32">
      <Heading index="01" eyebrow="About me" title="Stories told" accent="frame by frame." />

      {/* The lead paragraph lights up word by word as it scrolls through */}
      <Scene className="max-w-5xl">
        <p
          className="font-display text-2xl font-medium leading-[1.35] tracking-[-0.015em] sm:text-4xl"
          style={{ "--n": words.length } as CSSProperties}
        >
          {words.map((w, i) => (
            <span key={i} className="mn-word" style={{ "--i": i } as CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
      </Scene>

      <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-brand to-rose opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40" />
                <span className="mn-gradient-text font-display text-sm font-semibold">0{i + 1}</span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
