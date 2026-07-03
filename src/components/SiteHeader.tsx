import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/content";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Papers", href: "/papers" },
  { label: "Projects", href: "/projects" },
];

export function SiteHeader({ showPhoto = true }: { showPhoto?: boolean }) {
  return (
    <header className="site-header">
      <div className="site-header-top">
        {showPhoto && (
          <Image
            src={site.profileImage}
            alt={site.name}
            width={120}
            height={120}
            className="profile-photo"
            priority
          />
        )}
        <div>
          <h1 className="academic-name">{site.name}</h1>
          <p className="mt-2 text-[15px] leading-relaxed">
            <span className="text-muted">Email:</span>{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.personalEmail && (
              <>
                {" "}
                |{" "}
                <a href={`mailto:${site.personalEmail}`}>
                  {site.personalEmail}
                </a>
              </>
            )}
          </p>
          <p className="mt-2 text-[15px]">
            <a href={site.googleScholar} target="_blank" rel="noopener noreferrer">
              Google Scholar
            </a>
            {" | "}
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              Github
            </a>
            {" | "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
          <p className="mt-2 text-[15px]">
            <span className="text-muted">More:</span>{" "}
            {navItems
              .filter((item) => item.href !== "/")
              .map((item, i) => (
                <span key={item.href}>
                  {i > 0 && " | "}
                  <Link href={item.href}>{item.label}</Link>
                </span>
              ))}
          </p>
        </div>
      </div>
    </header>
  );
}

export function PageNav({ current }: { current: "home" | "papers" | "projects" }) {
  return (
    <nav className="page-nav" aria-label="Site sections">
      {navItems.map((item) => {
        const isCurrent =
          (current === "home" && item.href === "/") ||
          (current === "papers" && item.href === "/papers") ||
          (current === "projects" && item.href === "/projects");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={isCurrent ? "page-nav-active" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
