import { site } from "@/data/content";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-card-border px-6 py-16 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">
              Let&apos;s chat at ICML
            </h2>
            <p className="mt-2 max-w-md text-muted">
              Interested in LLM reasoning, agent benchmarks, or interpretable
              ML? I&apos;d love to connect in Seoul.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-sm text-accent hover:underline"
            >
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted hover:text-foreground"
            >
              github.com/Dhairyakuchhal
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted hover:text-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <p className="mt-12 font-mono text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
