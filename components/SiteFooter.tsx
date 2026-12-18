import Link from "next/link";
import { site } from "@/data/site";
import { asset } from "@/lib/paths";

const siteLinks = [
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              KS
            </span>
            <span className="brand-text">{site.name}</span>
          </Link>
          <p>{site.tagline}</p>
        </div>

        <div className="footer-column">
          <p className="eyebrow">Site</p>
          {siteLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <p className="eyebrow">Elsewhere</p>
          <a href={site.links.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={asset(site.resume)} download>
            Resume PDF ↓
          </a>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="mono">Built with Next.js · Static export</span>
      </div>
    </footer>
  );
}
