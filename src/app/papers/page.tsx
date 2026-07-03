import Link from "next/link";
import { SiteHeader, PageNav } from "@/components/SiteHeader";
import { AuthorList } from "@/components/AuthorList";
import { paperDetails } from "@/data/papers";

function venueLabel(status: string, venue: string, year: string) {
  if (status === "under-review") return `${venue} ${year} — Under Review`;
  if (status === "ongoing") return `${venue} ${year} — Ongoing`;
  return `${venue} ${year}`;
}

export default function PapersPage() {
  return (
    <div className="academic-page">
      <SiteHeader showPhoto={false} />
      <PageNav current="papers" />

      <p className="bio-paragraph">
        Detailed notes on my research papers. For a quick list, see the{" "}
        <Link href="/">home page</Link>.
      </p>

      {paperDetails.map((paper) => (
        <section key={paper.id} id={paper.id} className="academic-section paper-detail">
          <h2 className="paper-detail-title">{paper.title}</h2>
          <p className="publication-authors">
            <AuthorList authors={paper.authors} />
          </p>
          <p className="publication-venue">
            <em>{venueLabel(paper.status, paper.venue, paper.year)}</em>
          </p>

          <p className="paper-links">
            {paper.links.map((link) => (
              <span key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  [{link.label}]
                </a>{" "}
              </span>
            ))}
          </p>

          <h3 className="paper-subheading">Abstract</h3>
          <p className="paper-abstract">{paper.abstract}</p>

          <h3 className="paper-subheading">Discussion</h3>
          {paper.discussion.map((para) => (
            <p key={para.slice(0, 40)} className="paper-paragraph">
              {para}
            </p>
          ))}

          <h3 className="paper-subheading">Key findings</h3>
          <ul className="paper-findings">
            {paper.keyFindings.map((finding) => (
              <li key={finding}>{finding}</li>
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
