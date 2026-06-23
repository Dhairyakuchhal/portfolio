import { site } from "@/data/content";
import { SectionWrapper } from "./SectionWrapper";

export function About() {
  return (
    <SectionWrapper id="about" className="bg-card/30">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 accent-rule" />
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Background
          </p>
        </div>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">About</h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="leading-relaxed text-muted">{site.bio}</p>
            <p className="mt-4 leading-relaxed text-muted">{site.currentRole}</p>
            <p className="mt-4 font-mono text-sm text-foreground">
              {site.education}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-sm font-medium text-accent-soft">
              Research Interests
            </h3>
            <ul className="mt-4 space-y-2">
              {site.researchInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-2 text-sm text-muted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {interest}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-mono text-sm font-medium text-accent-soft">
              Highlights
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>· JEE Advanced 2024 — AIR 179 (CRL)</li>
              <li>· Research Co-ordinator, ARIES (AI/ML Club, IIT Delhi)</li>
              <li>· DISSOLVR accepted at ICML 2026</li>
              <li>· Building Repo Resurrection — agent benchmark for OSS reimplementation</li>
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
