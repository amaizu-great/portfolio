import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project, Shot } from "@/lib/content";

/** When the image size is known, the frame takes the image's exact shape (overrides the default aspect class). */
function frameRatio(shot: Shot) {
  return shot.size ? { aspectRatio: `${shot.size[0]} / ${shot.size[1]}` } : undefined;
}

/** Screenshots are served at higher quality than Next's default (75) so UI text stays crisp. Must be listed in next.config `images.qualities`. */
const SHOT_QUALITY = 90;

/**
 * Shows the screenshot if one is set, otherwise a clearly marked placeholder.
 * If the shot has a dark-mode version, both images are stacked and the theme
 * fades between them with opacity. Both stay loaded, so the switch is instant
 * (display:none would leave the other image unloaded until you toggle).
 */
export function Slot({ shot, className = "", sizes, priority }: { shot: Shot; className?: string; sizes?: string; priority?: boolean }) {
  if (shot.src) {
    const common = {
      fill: true,
      sizes: sizes ?? "(max-width: 768px) 100vw, 50vw",
      quality: SHOT_QUALITY,
      priority,
    } as const;
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className}`} style={frameRatio(shot)}>
        {shot.srcDark ? (
          <>
            <Image {...common} src={shot.src} alt={shot.label} className="object-cover object-top transition-opacity duration-300 dark:opacity-0" />
            <Image {...common} src={shot.srcDark} alt="" aria-hidden className="object-cover object-top opacity-0 transition-opacity duration-300 dark:opacity-100" />
          </>
        ) : (
          <Image {...common} src={shot.src} alt={shot.label} className="object-cover object-top" />
        )}
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${shot.label}`}
      className={`slot relative flex items-center justify-center bg-surface-2 ${className}`}
    >
      <div className="max-w-[85%] text-center">
        <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-accent uppercase">Screenshot needed</p>
        <p className="mt-1.5 text-[13px] font-medium text-fg">{shot.label}</p>
        <p className="mt-1 text-[11px] leading-snug text-muted">{shot.hint}</p>
      </div>
    </div>
  );
}

export function Browser({ shot, priority }: { shot: Shot; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Slot shot={shot} className="aspect-[16/10] w-full" sizes="(max-width: 1024px) 100vw, 60vw" priority={priority} />
    </div>
  );
}

/** Perceived brightness of a #rrggbb colour, to pick dark or light status-bar text. */
function isLightColor(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

/** iPhone-style status bar: time on the left, signal / wifi / battery on the right, room for the island in the middle. */
function StatusBar() {
  return (
    <div className="flex h-[12cqw] items-center justify-between px-[7.5cqw] pt-[1cqw]" aria-hidden>
      <span className="text-[4.3cqw] leading-none font-semibold tracking-tight">9:41</span>
      <span className="flex items-center gap-[1.4cqw]">
        <svg viewBox="0 0 18 12" className="h-[2.9cqw]" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[2.9cqw]" fill="currentColor">
          <path d="M8 2.4c2.3 0 4.4.9 6 2.4l1.3-1.4A10.4 10.4 0 0 0 8 .5 10.4 10.4 0 0 0 .7 3.4L2 4.8a8.5 8.5 0 0 1 6-2.4Z" />
          <path d="M8 6.1c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.8 6.8 0 0 0 8 4.2 6.8 6.8 0 0 0 3.3 6l1.3 1.4c.9-.8 2.1-1.3 3.4-1.3Z" />
          <path d="M8 9.7 6 7.9c1.1-1 2.9-1 4 0L8 9.7Z" />
        </svg>
        <svg viewBox="0 0 27 12" className="h-[2.9cqw]" fill="none">
          <rect x="0.5" y="0.5" width="23" height="11" rx="3.2" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="20" height="8" rx="2" fill="currentColor" />
          <path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

/**
 * A modern phone: proportional corners (sized with container units, so it reads as a
 * phone at any width), titanium-style frame, side buttons, dynamic island and a status
 * bar above the screenshot. The status bar takes the screenshot's top colour (shot.bar)
 * so it blends into the app, and follows the light/dark theme when there are two images.
 */
export function Phone({ shot, className = "", style }: { shot: Shot; className?: string; style?: CSSProperties }) {
  const light = shot.bar?.light;
  const dark = shot.bar?.dark ?? light;
  const barVars = {
    "--bar": light ?? "var(--surface-2)",
    "--bar-dark": dark ?? "var(--surface-2)",
    "--bar-fg": light ? (isLightColor(light) ? "#0b0b0d" : "#ffffff") : "var(--fg)",
    "--bar-fg-dark": dark ? (isLightColor(dark) ? "#0b0b0d" : "#ffffff") : "var(--fg)",
  } as CSSProperties;

  return (
    <div className={`@container ${className}`} style={style}>
      <div className="relative">
        {/* Side buttons: action + volume on the left, power on the right */}
        <span className="absolute top-[22%] -left-[1.1cqw] h-[5%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[#2a2a2e]" aria-hidden />
        <span className="absolute top-[30%] -left-[1.1cqw] h-[9%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[#2a2a2e]" aria-hidden />
        <span className="absolute top-[41%] -left-[1.1cqw] h-[9%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[#2a2a2e]" aria-hidden />
        <span className="absolute top-[32%] -right-[1.1cqw] h-[14%] w-[1.4cqw] rounded-r-[0.8cqw] bg-[#2a2a2e]" aria-hidden />

        {/* Frame: thin metal edge around a black bezel */}
        <div className="relative rounded-[15cqw] bg-gradient-to-b from-[#5b5b61] via-[#2c2c30] to-[#4a4a50] p-[0.9cqw] shadow-card">
          <div className="rounded-[14.2cqw] bg-[#050506] p-[2.6cqw]">
            <div className="relative overflow-hidden rounded-[11.8cqw]" style={barVars}>
              {/* Dynamic island */}
              <span className="absolute top-[2.6cqw] left-1/2 z-10 h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-black" aria-hidden />
              {/* With one image, --bar-dark equals --bar, so the colour holds in both themes. */}
              <div className="bg-[var(--bar)] text-[var(--bar-fg)] dark:bg-[var(--bar-dark)] dark:text-[var(--bar-fg-dark)]">
                <StatusBar />
              </div>
              <Slot shot={shot} className="aspect-[9/18] w-full" sizes="(max-width: 768px) 50vw, 20vw" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TONE: Record<Project["status"]["tone"], string> = {
  live: "bg-emerald-500",
  soon: "bg-amber-400",
  demo: "bg-sky-400",
  info: "bg-muted",
};

export function Status({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
      <span className={`size-1.5 rounded-full ${TONE[status.tone]}`} />
      {status.label}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{children}</span>;
}

export function SectionHead({ id, eyebrow, title, intro }: { id?: string; eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <div id={id} className="reveal mb-12 max-w-2xl sm:mb-16">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-pretty text-muted">{intro}</p>}
    </div>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
