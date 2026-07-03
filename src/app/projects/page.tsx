import Link from "next/link";
import { SiteHeader, PageNav } from "@/components/SiteHeader";
import { site, type ProjectCategory } from "@/data/content";

const categoryOrder: ProjectCategory[] = ["ML", "Systems", "Web", "Games"];

export default function ProjectsPage() {
  const grouped = categoryOrder.map((category) => ({
    category,
    projects: site.projects.filter((p) => p.category === category),
  })).filter((g) => g.projects.length > 0);

  return (
    <div className="academic-page">
      <SiteHeader showPhoto={false} />
      <PageNav current="projects" />

      <p className="bio-paragraph">
        Selected engineering and research projects — systems work, ML tooling,
        and game engines. <Link href="/">Back to home</Link>.
      </p>

      {grouped.map(({ category, projects }) => (
        <section key={category} className="academic-section">
          <h2>{category}</h2>
          <ul className="project-list">
            {projects.map((project) => (
              <li key={project.id} className="project-item project-item-detailed">
                <strong>{project.title}</strong>
                <span className="text-muted"> | {project.year}</span>
                <br />
                <span className="text-muted text-sm">
                  {project.tech.join(" · ")}
                </span>
                <p className="mt-1">{project.description}</p>
                {project.highlights.length > 0 && (
                  <ul className="project-highlights">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {project.github && (
                  <p className="mt-1">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      [Github]
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="academic-footer">
        <p>
          <Link href="/">← Back to home</Link>
        </p>
      </footer>
    </div>
  );
}
