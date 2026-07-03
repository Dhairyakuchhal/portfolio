import Link from "next/link";
import { SiteHeader, PageNav } from "@/components/SiteHeader";
import { AuthorList } from "@/components/AuthorList";
import { site, type Paper } from "@/data/content";

function venueLabel(paper: Paper) {
  const status =
    paper.status === "accepted"
      ? ""
      : paper.status === "under-review"
        ? " — Under Review"
        : " — Ongoing";
  return `${paper.venue} ${paper.year}${status}`;
}

export function AcademicHome() {
  return (
    <div className="academic-page">
      <SiteHeader />
      <PageNav current="home" />

      <p className="bio-paragraph">{site.bio}</p>

      <section className="academic-section">
        <h2>Recent News</h2>
        <table className="news-table">
          <tbody>
            {site.news.map((item) => (
              <tr key={`${item.date}-${item.text.slice(0, 24)}`}>
                <td className="news-date">[{item.date}]</td>
                <td>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        [{item.link.label}]
                      </a>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="academic-section">
        <h2>
          Publications{" "}
          <span className="section-link">
            (<Link href="/papers">detailed write-ups →</Link>)
          </span>
        </h2>
        <ul className="publication-list">
          {site.papers.map((paper) => (
            <li key={paper.id} className="publication-item">
              <p className="publication-title">
                <Link href={`/papers#${paper.id}`}>{paper.title}</Link>
              </p>
              <p className="publication-authors">
                <AuthorList authors={paper.authors} />
              </p>
              <p className="publication-venue">
                <em>{venueLabel(paper)}</em>
                {paper.links?.map((link) => (
                  <span key={link.href}>
                    {" "}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      [{link.label}]
                    </a>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="academic-section">
        <h2>Experience</h2>
        <table className="experience-table">
          <tbody>
            {site.experience.map((exp) => (
              <tr key={exp.id}>
                <td className="experience-meta">
                  <strong>{exp.role}</strong>
                  <br />
                  {exp.period}
                  <br />
                  {exp.organization}
                  <br />
                  <span className="text-muted">{exp.location}</span>
                </td>
                <td>{exp.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer className="academic-footer">
        <p>
          See also: <Link href="/papers">Papers</Link> ·{" "}
          <Link href="/projects">Projects</Link>
        </p>
        <p className="mt-2">
          Last updated {new Date().getFullYear()}. Reach me at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </footer>
    </div>
  );
}
