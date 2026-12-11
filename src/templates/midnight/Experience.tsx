import Reveal from "@/components/Reveal";
import { certifications, education, experience } from "@/data/portfolio";
import Heading from "./Heading";
import Scene from "./Scene";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-32">
      <Heading index="03" eyebrow="Experience" title="Where I've been" accent="creating." />

      <Scene tag="div" className="relative">
        <span className="absolute left-[7.5px] top-2 bottom-2 w-px bg-white/10" aria-hidden />
        <span
          className="mn-line-fill absolute left-[7.5px] top-2 bottom-2 w-px bg-gradient-to-b from-brand via-rose to-accent"
          aria-hidden
        />
        <ol className="space-y-6">
          {experience.map((job, i) => (
            <li key={job.company}>
              <Reveal className="relative pl-12">
                <span
                  className={`absolute left-0 top-8 h-4 w-4 rounded-full border-[3px] border-ink ${
                    i === 0 ? "bg-accent shadow-[0_0_0_4px_rgb(255_178_122/0.2)]" : "bg-brand"
                  }`}
                />
                <div className="rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7 backdrop-blur-sm transition-colors hover:border-white/15 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold tracking-tight">
                      {job.role} <span className="mn-gradient-text">@ {job.company}</span>
                    </h3>
                    <p className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                      {job.period}
                      {job.location ? ` · ${job.location}` : ""}
                    </p>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-muted">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Scene>

      <div className="mt-28 grid gap-14 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-8 font-display text-2xl font-semibold tracking-tight">Education</h3>
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.title} className="rounded-3xl border border-white/[0.07] bg-white/[0.025] p-6">
                <p className="text-sm text-accent">{e.period}</p>
                <h4 className="mt-2 font-display text-lg font-semibold">{e.title}</h4>
                <p className="text-muted">{e.place}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="mb-8 font-display text-2xl font-semibold tracking-tight">Certifications</h3>
          <div className="space-y-4">
            {certifications.map((c) => (
              <div key={c.title} className="mn-gradient-border rounded-3xl p-6">
                <p className="text-sm text-accent">{c.issuer}</p>
                <h4 className="mt-2 font-display text-lg font-semibold">{c.title}</h4>
                <p className="mt-2 leading-relaxed text-muted">{c.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
