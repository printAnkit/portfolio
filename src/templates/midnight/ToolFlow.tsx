import { aiTools, services, software } from "@/data/portfolio";
import Scene from "./Scene";

/** Two big rows of text that slide in opposite directions as you scroll past. */
export default function ToolFlow() {
  const tools = [...software.map((s) => s.name), ...aiTools];
  const crafts = services.map((s) => s.title);
  const rowA = [...tools, ...tools, ...tools];
  const rowB = [...crafts, ...crafts, ...crafts, ...crafts];

  return (
    <Scene className="relative overflow-hidden border-y border-white/5 bg-white/[0.015] py-10 select-none">
      <div aria-hidden className="flex flex-col gap-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
        <div className="mn-flow-a flex w-max items-center gap-10 whitespace-nowrap">
          {rowA.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={i % 2 ? "mn-outline" : "text-white/85"}>{t}</span>
              <span className="mn-gradient-text text-3xl">✦</span>
            </span>
          ))}
        </div>
        <div className="mn-flow-b flex w-max items-center gap-10 whitespace-nowrap">
          {rowB.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={i % 2 ? "text-white/85" : "mn-outline"}>{t}</span>
              <span className="text-2xl text-white/25">●</span>
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">Tools: {tools.join(", ")}</p>
    </Scene>
  );
}
