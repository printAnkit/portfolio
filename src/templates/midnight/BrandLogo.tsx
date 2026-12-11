import type { IconType } from "react-icons";
import { RiOpenaiFill } from "react-icons/ri";
import { SiClaude, SiCoreldraw, SiElevenlabs, SiGooglegemini } from "react-icons/si";

/**
 * App logos for the toolkit. Adobe apps are drawn the way Adobe draws its own icons
 * (dark rounded square, coloured outline + two-letter mark) because icon packs can't
 * ship them; everything else uses the real brand mark.
 */
type Logo =
  | { kind: "adobe"; letters: string; fg: string; bg: string }
  | { kind: "icon"; Icon: IconType; fg: string; bg: string }
  | { kind: "mark"; letters: string; fg: string; bg: string; serif?: boolean };

const logos: Record<string, Logo> = {
  "Premiere Pro": { kind: "adobe", letters: "Pr", fg: "#9999ff", bg: "#00005b" },
  "After Effects": { kind: "adobe", letters: "Ae", fg: "#9999ff", bg: "#00005b" },
  Photoshop: { kind: "adobe", letters: "Ps", fg: "#31a8ff", bg: "#001e36" },
  Illustrator: { kind: "adobe", letters: "Ai", fg: "#ff9a00", bg: "#330000" },
  CorelDRAW: { kind: "icon", Icon: SiCoreldraw, fg: "#ffffff", bg: "linear-gradient(135deg,#44b549,#0f7a3a)" },
  Canva: { kind: "mark", letters: "C", fg: "#ffffff", bg: "linear-gradient(135deg,#00c4cc,#7d2ae8)", serif: true },
  ChatGPT: { kind: "icon", Icon: RiOpenaiFill, fg: "#ffffff", bg: "#10a37f" },
  Gemini: { kind: "icon", Icon: SiGooglegemini, fg: "#ffffff", bg: "linear-gradient(135deg,#4285f4,#9b72cb,#d96570)" },
  HeyGen: { kind: "mark", letters: "H", fg: "#ffffff", bg: "linear-gradient(135deg,#7559ff,#2d6bff)" },
  ElevenLabs: { kind: "icon", Icon: SiElevenlabs, fg: "#000000", bg: "#ffffff" },
  Claude: { kind: "icon", Icon: SiClaude, fg: "#ffffff", bg: "#d97757" },
};

export default function BrandLogo({ name, size = 56 }: { name: string; size?: number }) {
  const logo = logos[name];
  const radius = Math.round(size * 0.24);
  const base = { width: size, height: size, borderRadius: radius };

  if (!logo) {
    return (
      <span
        className="flex shrink-0 items-center justify-center bg-white/10 font-display font-bold"
        style={{ ...base, fontSize: size * 0.4 }}
      >
        {name[0]}
      </span>
    );
  }

  if (logo.kind === "adobe") {
    return (
      <span
        aria-hidden
        className="flex shrink-0 items-center justify-center font-sans font-bold tracking-tight"
        style={{
          ...base,
          background: logo.bg,
          color: logo.fg,
          boxShadow: `inset 0 0 0 ${Math.max(1.5, size * 0.04)}px ${logo.fg}`,
          fontSize: size * 0.42,
        }}
      >
        {logo.letters}
      </span>
    );
  }

  if (logo.kind === "icon") {
    const { Icon } = logo;
    return (
      <span
        aria-hidden
        className="flex shrink-0 items-center justify-center"
        style={{ ...base, background: logo.bg, color: logo.fg }}
      >
        <Icon style={{ width: size * 0.55, height: size * 0.55 }} />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center font-bold ${logo.serif ? "font-editorial italic" : "font-display"}`}
      style={{ ...base, background: logo.bg, color: logo.fg, fontSize: size * (logo.serif ? 0.62 : 0.46) }}
    >
      {logo.letters}
    </span>
  );
}
