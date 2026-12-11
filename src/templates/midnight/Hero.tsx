import type { CSSProperties } from "react";
import SocialLinks from "@/components/SocialLinks";
import { experience, profile, stats } from "@/data/portfolio";
import CountUp from "./CountUp";
import Portrait from "./Portrait";
import Scene from "./Scene";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  const current = experience[0];

  return (
    <Scene tag="section" mode="exit" id="top" className="relative flex min-h-svh items-center pt-28 pb-16">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="mn-hero-copy">
          <p
            className="mn-rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-muted backdrop-blur"
            style={d(0)}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance & full-time
          </p>

          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]">
            <span className="mn-rise block" style={d(120)}>
              Stories,
            </span>
            <span className="mn-rise block" style={d(240)}>
              cut to{" "}
              <span className="mn-gradient-text pr-2 font-editorial font-normal italic tracking-normal">
                move
              </span>
            </span>
            <span className="mn-rise block text-white/40" style={d(360)}>
              people.
            </span>
          </h1>

          <p className="mn-rise mt-7 max-w-md text-base leading-relaxed text-muted sm:text-[1.05rem]" style={d(480)}>
            I&apos;m <span className="text-white">{profile.name}</span>, a {profile.role.toLowerCase()} in{" "}
            {profile.location}. {profile.tagline}
          </p>

          <div className="mn-rise mt-9 flex flex-wrap items-center gap-4" style={d(600)}>
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              <span className="relative z-10">View my work</span>
              <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
              <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-brand via-rose to-accent transition-transform duration-500 group-hover:translate-y-0" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-3.5 font-semibold transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Let&apos;s talk
            </a>
            <SocialLinks
              className="gap-2 sm:ml-2"
              linkClassName="h-11 w-11 justify-center rounded-full border border-white/10 text-muted hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
            />
          </div>

          <dl className="mn-rise mt-12 grid max-w-lg grid-cols-3 gap-6" style={d(720)}>
            {stats.map((s) => (
              <div key={s.label} className="border-l border-white/10 pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mn-hero-photo relative">
          <div className="mn-rise" style={d(300)}>
            <Portrait name={profile.name} />
          </div>

          <div
            className="mn-float absolute bottom-[12%] -left-2 z-10 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-left-6"
            style={d(0)}
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Currently at</p>
            <p className="mt-0.5 font-display font-semibold">{current.company}</p>
          </div>
          <div
            className="mn-float absolute top-[14%] -right-1 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-right-4"
            style={d(1500)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-rose text-sm">
              ▶
            </span>
            <div>
              <p className="font-display font-semibold leading-none">{stats[1]?.value}</p>
              <p className="mt-1 text-[11px] text-muted">views delivered</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-muted [@media(min-width:1024px)_and_(min-height:1000px)]:flex"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-white/10">
          <span className="mn-scroll-cue absolute inset-0 bg-gradient-to-b from-brand to-accent" />
        </span>
      </a>
    </Scene>
  );
}
