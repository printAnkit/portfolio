import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/portfolio";
import Scene from "./Scene";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "Behance", value: "behance.net/laxmisingh01", href: profile.behance },
  { label: "Location", value: profile.location },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-32">
      <Scene className="mn-zoom">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0d0b1a] px-6 py-16 sm:px-14 sm:py-24">
          <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-deep/70 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-rose/35 blur-[120px]" />
          <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-accent/25 blur-[100px]" />

          <p className="relative text-xs font-medium uppercase tracking-[0.28em] text-white/60">Get in touch</p>
          <h2 className="relative mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
            Have a project in mind? Let&apos;s make it{" "}
            <span className="mn-gradient-text pr-2 font-editorial font-normal italic tracking-normal">move.</span>
          </h2>

          <div className="relative mt-12 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Say hello
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <SocialLinks
              className="gap-3"
              linkClassName="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium backdrop-blur hover:border-white/40 hover:bg-white/10"
              showLabel
            />
          </div>

          <dl className="relative mt-16 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <div key={c.label} className="min-w-0">
                <dt className="text-xs uppercase tracking-[0.2em] text-white/50">{c.label}</dt>
                <dd className="mt-2 break-words font-medium">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Scene>
    </section>
  );
}
