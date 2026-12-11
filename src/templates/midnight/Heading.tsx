import Reveal from "@/components/Reveal";

export default function Heading({
  index,
  eyebrow,
  title,
  accent,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <Reveal className="mb-14">
      <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-muted">
        <span className="mn-gradient-text font-display text-sm tracking-normal">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-brand to-transparent" />
        {eyebrow}
      </p>
      <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
        {title}{" "}
        {accent && (
          <span className="mn-gradient-text pr-1 font-editorial font-normal italic tracking-normal">{accent}</span>
        )}
      </h2>
    </Reveal>
  );
}
