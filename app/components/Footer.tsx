import Link from "next/link";

import { navLinks, site } from "../site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="foot-grid">
        <section className="foot-panel">
          <h2 className="foot-title">GET IN TOUCH</h2>

          <p className="foot-text">
            Open to internship and junior roles in cloud, DevOps and platform
            engineering.
          </p>

          <p className="foot-label">EMAIL</p>
          <p className="foot-email">{site.email}</p>
        </section>

        <section className="foot-panel">
          <h2 className="foot-title">ELSEWHERE</h2>

          <ul className="foot-list">
            <li>
              <a
                className="foot-link"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB ↗
              </a>
            </li>

            <li>
              <a
                className="foot-link"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINKEDIN ↗
              </a>
            </li>

            <li>
              <a
                className="foot-link"
                href={site.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                CODE FOR THIS SITE ↗
              </a>
            </li>
          </ul>
        </section>

        <section className="foot-panel">
          <h2 className="foot-title">PAGES</h2>

          <ul className="foot-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="foot-link" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="foot-bar">
        <span>
          © {year} {site.owner}
        </span>

        <span className="foot-bar-dot" aria-hidden="true">
          ●
        </span>

        <span>BUILT WITH NEXT.JS + PLAIN CSS</span>
      </p>
    </footer>
  );
}