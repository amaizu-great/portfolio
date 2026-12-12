import ProjectCard from "@/components/ProjectCard";
import SystemDiagram from "@/components/SystemDiagram";
import LocalTime from "@/components/LocalTime";
import { SectionHead } from "@/components/ui";
import { about, experience, periodLabel, profile, projects, roles, stack } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-32 pb-20 sm:px-8 sm:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted" style={{ ["--i" as string]: 0 }}>
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="size-2 rounded-full bg-emerald-500" />
              </span>
              Open to remote roles
            </p>

            <h1 className="mt-7 text-5xl leading-[0.98] font-semibold tracking-[-0.05em] text-balance sm:text-7xl">
              <span className="rise block" style={{ ["--i" as string]: 1 }}>
                {profile.name}.
              </span>
              <span className="rise block text-muted" style={{ ["--i" as string]: 2 }}>
                Full-stack &amp; <span className="text-accent">mobile</span> developer.
              </span>
            </h1>

            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted" style={{ ["--i" as string]: 3 }}>
              {profile.pitch}
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={{ ["--i" as string]: 4 }}>
              <a href="#work" className="rounded-full bg-fg px-6 py-3.5 font-medium text-bg transition-transform hover:-translate-y-0.5">
                View my work
              </a>
              <a href={profile.cv} className="rounded-full border border-line px-6 py-3.5 font-medium transition-colors hover:border-fg">
                Download CV
              </a>
            </div>

            <dl className="rise mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6 text-sm" style={{ ["--i" as string]: 5 }}>
              <div>
                <dt className="text-muted">Building since</dt>
                <dd className="mt-1 font-medium">{profile.since}</dd>
              </div>
              <div>
                <dt className="text-muted">Based in</dt>
                <dd className="mt-1 font-medium">Nigeria · {profile.utc}</dd>
              </div>
              <div>
                <dt className="text-muted">Local time</dt>
                <dd className="mt-1 font-medium">
                  <LocalTime />
                </dd>
              </div>
            </dl>
          </div>

          <div className="rise flex justify-center lg:justify-end" style={{ ["--i" as string]: 3 }}>
            <SystemDiagram />
          </div>
        </div>
      </section>

      {/* ── Work ─────────────────────────────────────────── */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead
          eyebrow="Selected work"
          title="Products I've built, across web, mobile and backend."
          intro="Click a project for the full case study: what it is, what I built and the stack."
        />
        <div className="space-y-6 sm:space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </section>

      {/* ── Roles ────────────────────────────────────────── */}
      <section id="roles" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <SectionHead
            eyebrow="What I can do for your team"
            title="Hire me for any part of the stack."
            intro="Each of these is backed by shipped work."
          />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {roles.map((r) => (
              <article key={r.role} className="reveal bg-bg p-7 sm:p-9">
                <h3 className="text-2xl font-semibold tracking-tight">{r.role}</h3>
                <p className="mt-3 text-pretty text-muted">{r.line}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {r.proof.map((x) => (
                    <li key={x} className="rounded-full bg-surface-2 px-3 py-1 text-xs">
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="reveal mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {stack.map((g) => (
              <div key={g.group}>
                <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{g.group}</p>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i} className="font-medium">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ───────────────────────────────────── */}
      <section id="experience" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead eyebrow="Experience" title="Where I've been building." />
        <ol className="border-t border-line">
          {experience.map((e) => (
            <li key={e.org} className="reveal grid gap-2 border-b border-line py-7 sm:grid-cols-[1fr_1.4fr_auto] sm:items-baseline sm:gap-8">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{e.org}</h3>
                <p className="text-sm text-muted">{e.role}</p>
              </div>
              <p className="text-pretty text-muted">{e.note}</p>
              <p className="font-mono text-xs text-muted sm:text-right">
                {periodLabel(e)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal">
            {/* TODO: replace with your photo at public/me.jpg (see list in README) */}
            <div
              role="img"
              aria-label="Placeholder: portrait photo"
              className="slot flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-3xl border border-line bg-surface-2"
            >
              <div className="text-center">
                <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">Photo needed</p>
                <p className="mt-1.5 text-sm font-medium">Your portrait</p>
                <p className="mt-1 text-xs text-muted">Head &amp; shoulders, plain background, 4:5</p>
              </div>
            </div>
          </div>
          <div className="reveal">
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">About</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Hi, I&apos;m {profile.firstName}.</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-pretty text-muted">
              {about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
