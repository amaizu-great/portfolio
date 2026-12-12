import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/lib/content";
import { Arrow, Browser, Phone, Status, Tag } from "./ui";

/** Device composition used on both the card and the case-study hero (shared element). */
export function ProjectVisual({ p, priority }: { p: Project; priority?: boolean }) {
  const desktop = p.shots.find((s) => s.kind === "desktop");
  const phones = p.shots.filter((s) => s.kind === "phone");

  // Mobile-first project (Go-Roadee): lead with phones.
  if (phones.length >= 2 && (!desktop || p.slug === "go-roadee")) {
    return (
      <div className="flex items-end justify-center gap-3 sm:gap-4">
        {phones.slice(0, 3).map((s, i) => (
          <Phone
            key={s.label}
            shot={s}
            className={`w-[30%] max-w-[190px] transition-transform duration-500 ${i === 1 ? "-translate-y-6 group-hover:-translate-y-9" : "group-hover:-translate-y-2"}`}
          />
        ))}
      </div>
    );
  }

  // The phone overlaps the browser's bottom-right corner. Its width is derived from
  // the browser's shape so it never rises above the browser on wide screenshots.
  // Browser = 88% of the width.
  const ratio = desktop?.size ? desktop.size[1] / desktop.size[0] : 10 / 16;
  // Phone height / width: screen (status bar ≈ 12% + screenshot) inside a frame ≈ 7% of the width.
  const screenRatio = phones[0]?.size ? phones[0].size[1] / phones[0].size[0] : 18 / 9;
  const phoneRatio = 0.93 * (0.12 + screenRatio) + 0.07;
  const phoneWidth = Math.min(phones[0]?.size ? 22 : 26, ((0.88 * ratio + 0.06) / phoneRatio) * 100 * 0.95);

  return (
    <div className="relative pr-[12%] pb-[6%]">
      {desktop && <Browser shot={desktop} priority={priority} />}
      {phones[0] && (
        <Phone
          shot={phones[0]}
          className="absolute right-0 bottom-0 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-2"
          style={{ width: `${phoneWidth}%` }}
        />
      )}
    </div>
  );
}

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group reveal relative block overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-fg/20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: p.accent }}
      />
      <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-muted">0{index + 1}</span>
            <Status status={p.status} />
          </div>
          <ViewTransition name={`title-${p.slug}`}>
            <h3 className="mt-6 w-fit text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{p.name}</h3>
          </ViewTransition>
          <p className="mt-2 font-mono text-xs text-muted">{p.kicker}</p>
          <p className="mt-5 max-w-md text-pretty text-muted">{p.summary}</p>
          <p className="mt-5 text-sm">
            <span className="text-muted">Role · </span>
            {p.role}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.stack.slice(0, 5).map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
            Read case study
            <Arrow className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <ViewTransition name={`visual-${p.slug}`}>
          <div>
            <ProjectVisual p={p} />
          </div>
        </ViewTransition>
      </div>
    </Link>
  );
}
