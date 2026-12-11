import type { CSSProperties } from "react";
import Image from "next/image";
import { profile, projects } from "@/data/portfolio";
import Heading from "./Heading";
import Scene from "./Scene";

/**
 * On large screens the section pins and the project row slides sideways as you
 * scroll down (Scene "sticky" progress). On small screens it is a plain stack.
 */
export default function Work() {
  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-6xl px-5 pt-32">
        <Heading index="02" eyebrow="Selected work" title="Featured" accent="projects." />
      </div>

      <Scene mode="sticky" className="mn-hscroll" style={{ "--cards": projects.length + 1 } as CSSProperties}>
        <div className="mn-hscroll-pin">
          <div className="mn-hscroll-track">
            {projects.map((p, i) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mn-hcard group flex flex-col overflow-hidden rounded-[2rem] border border-white/[0.07] bg-surface/80 backdrop-blur transition-colors hover:border-white/25"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={1424}
                    height={1106}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="aspect-[1424/1106] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1 font-display text-xs font-semibold backdrop-blur">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span className="absolute right-5 top-5 flex h-12 w-12 -translate-y-2 items-center justify-center rounded-full bg-white text-xl text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    ↗
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.description}</p>
                </div>
              </a>
            ))}

            <a
              href={profile.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="mn-hcard group relative flex min-h-96 flex-col justify-between overflow-hidden rounded-[2rem] p-9"
            >
              <span className="absolute inset-0 bg-gradient-to-br from-brand-deep via-[#7a3fd1] to-rose transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
              <span className="relative font-display text-xs uppercase tracking-[0.28em] text-white/70">Behance</span>
              <div className="relative">
                <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  See the full portfolio on Behance
                </h3>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition-colors group-hover:bg-white group-hover:text-ink">
                  behance.net/laxmisingh01
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </p>
              </div>
            </a>
          </div>

          <div className="mn-hscroll-bar mx-auto mt-10 hidden h-px w-full max-w-6xl bg-white/10 lg:block">
            <span className="block h-full origin-left bg-gradient-to-r from-brand via-rose to-accent" />
          </div>
        </div>
      </Scene>
    </section>
  );
}
