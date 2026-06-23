import { site } from "@/data/content";
import { SectionWrapper } from "./SectionWrapper";

export function CurrentWork() {
  const work = site.currentWork;

  return (
    <SectionWrapper id="current" className="bg-background-alt/60">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 accent-rule" />
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Building now
          </p>
        </div>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">Current Work</h2>

        <article className="card-raised mt-10 rounded-2xl border border-card-border bg-card p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-accent-soft/30 bg-accent-soft/10 px-2.5 py-0.5 font-mono text-xs text-accent-soft">
              Ongoing
            </span>
            <span className="font-mono text-xs text-muted">{work.tagline}</span>
          </div>

          <h3 className="mt-5 font-display text-3xl md:text-4xl">
            {work.title}
          </h3>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {work.description}
          </p>

          <ul className="mt-6 space-y-3">
            {work.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </SectionWrapper>
  );
}
