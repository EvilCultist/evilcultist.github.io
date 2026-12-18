"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { basePath } from "@/lib/paths";

const navItems = [
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const cleanPath =
    (pathname ?? "/").replace(basePath, "").replace(/\/+$/, "") || "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 821px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            KS
          </span>
          <span className="brand-text">{site.name}</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`site-nav${open ? " is-open" : ""}`}
          id="site-navigation"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const itemPath = item.href.replace(/\/+$/, "");
            const active =
              itemPath === ""
                ? cleanPath === "/"
                : cleanPath === itemPath || cleanPath.startsWith(`${itemPath}/`);

            return (
              <Link
                key={item.href}
                className="nav-link"
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <a className="nav-link nav-email" href={`mailto:${site.email}`}>
            Email
          </a>
        </nav>
      </div>
    </header>
  );
}
