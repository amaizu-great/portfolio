import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ProjectVisual } from "@/components/ProjectCard";
import { Arrow, Browser, Phone, Status, Tag } from "@/components/ui";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, openGraph: { title: p.name, description: p.summary } };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const desktops = p.shots.filter((s) => s.kind === "desktop");
  const phones = p.shots.filter((s) => s.kind === "phone");

  return (
    <article>
      <header className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: p.accent }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36">
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
            ← All work
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Status status={p.status} />
            <span className="font-mono text-xs text-muted">{p.kicker}</span>
          </div>
          <ViewTransition name={`title-${p.slug}`}>
            <h1 className="mt-5 w-fit text-6xl font-semibold tracking-[-0.05em] sm:text-8xl">{p.name}</h1>
          </ViewTransition>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-pretty text-muted">{p.summary}</p>

          <dl className="mt-12 grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-muted">Role</dt>
              <dd className="mt-1 font-medium">{p.role}</dd>
            </div>
            <div>
              <dt className="text-muted">Platforms</dt>
              <dd className="mt-1 font-medium">{p.platforms.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Timeline</dt>
              <dd className="mt-1 font-medium">{p.period ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-muted">Links</dt>
              <dd className="mt-1 space-y-1 font-medium">
                {p.links.length === 0 && <span className="text-muted">Private / internal</span>}
                {p.links.map((l) =>
                  l.live ? (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1 underline-offset-4 hover:underline">
                      {l.label} <Arrow className="size-3.5" />
                      {l.note && <span className="font-normal text-muted">({l.note})</span>}
                    </a>
                  ) : (
                    <span key={l.href} className="block">
                      {l.label} <span className="font-normal text-muted">({l.note ?? "coming soon"})</span>
                    </span>
                  ),
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
          <ViewTransition name={`visual-${p.slug}`}>
            <div>
              <ProjectVisual p={p} priority />
            </div>
          </ViewTransition>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 border-t border-line px-5 py-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="reveal text-sm font-medium tracking-[0.18em] text-muted uppercase">Overview</h2>
        <div className="reveal space-y-5 text-xl leading-relaxed text-pretty">
          {p.overview.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 border-t border-line px-5 py-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="reveal text-sm font-medium tracking-[0.18em] text-muted uppercase">What I built</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {p.built.map((b) => (
            <div key={b.title} className="reveal rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-pretty text-muted">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 border-t border-line px-5 py-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="reveal text-sm font-medium tracking-[0.18em] text-muted uppercase">Stack</h2>
        <div className="reveal flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="reveal mb-10 text-sm font-medium tracking-[0.18em] text-muted uppercase">Screens</h2>
          {phones.length > 0 && (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {phones.map((s) => (
                <figure key={s.label} className="reveal">
                  <Phone shot={s} />
                  <figcaption className="mt-3 text-center text-xs text-muted">{s.label}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {desktops.length > 0 && (
            <div className={`grid gap-6 ${phones.length > 0 ? "mt-12" : ""}`}>
              {desktops.map((s) => (
                <figure key={s.label} className="reveal">
                  <Browser shot={s} />
                  <figcaption className="mt-3 text-xs text-muted">{s.label}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <nav className="border-t border-line" aria-label="Next project">
        <Link href={`/work/${next.slug}`} className="group mx-auto flex max-w-6xl items-end justify-between gap-6 px-5 py-20 sm:px-8">
          <div>
            <p className="text-sm text-muted">Next project</p>
            <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">{next.name}</p>
          </div>
          <Arrow className="size-10 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </nav>
    </article>
  );
}
