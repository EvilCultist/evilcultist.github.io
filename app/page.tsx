import Link from "next/link";
import { site } from "@/data/site";

const indexLinks = [
  {
    href: "/projects/",
    number: "01",
    title: "Projects",
    detail: "Engines, path tracers, tools, and systems work.",
  },
  {
    href: "/blog/",
    number: "02",
    title: "Blog",
    detail: "Notes on rendering, code, and the process.",
  },
  {
    href: "/about/",
    number: "03",
    title: "About",
    detail: "Research, experience, and the short version.",
  },
  {
    href: "/contact/",
    number: "04",
    title: "Contact",
    detail: "For work, collaboration, or a graphics question.",
  },
];

export default function Home() {
  return (
    <div className="home">
      <section className="home-hero wrap">
        <div className="home-top">
          <p className="eyebrow">Portfolio / 2026</p>
          <p className="home-status mono">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <h1 className="home-name">
          {site.name.split(" ").map((part, index) => (
            <span className={index > 0 ? "home-name-outline" : undefined} key={part}>
              {part}
            </span>
          ))}
        </h1>

        <div className="home-bottom">
          <p className="home-tagline">{site.tagline}</p>
          <p className="home-intro">{site.intro}</p>
        </div>
      </section>

      <nav className="index-links wrap" aria-label="Site sections">
        {indexLinks.map((link) => (
          <Link className="index-link" href={link.href} key={link.href}>
            <span className="index-number mono">{link.number}</span>
            <span className="index-copy">
              <strong>{link.title}</strong>
              <small>{link.detail}</small>
            </span>
            <span className="index-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </nav>

      <div className="home-foot wrap">
        <span className="mono">IIIT Delhi / CS + AI</span>
        <span className="mono">Pick a door</span>
      </div>
    </div>
  );
}
