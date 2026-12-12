import { profile } from "@/lib/content";
import { Arrow } from "./ui";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="reveal">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Contact</p>
          <h2 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Hiring for a remote role? Let&apos;s talk.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Frontend, backend, full-stack or mobile, I&apos;m happy to talk about any of them. I usually reply within a day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
              <Arrow className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.cv}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-medium transition-colors hover:border-fg"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {profile.location} · <LocalTime /> {profile.utc}
          </p>
          <ul className="flex gap-6">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Built with Next.js, by {profile.firstName}.</p>
        </div>
      </div>
    </footer>
  );
}
