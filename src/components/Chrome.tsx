"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content";

export function Logo({ className = "", word = false }: { className?: string; word?: boolean }) {
  return <span className={`logo ${word ? "logo-word" : ""} ${className}`} role="img" aria-label="Ein Jeong" />;
}

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/experience" },
  { label: "Research", href: "/research" },
  { label: "Travel", href: "/travel" },
  { label: "About", href: "/about" },
];

export function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <Link href="/" className="nav-logo" aria-label="Ein Jeong, home">
        <Logo />
      </Link>
      <nav aria-label="Main">
        <ul>
          {links.map((l) => {
            const active = l.href !== "/#work" && path.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link href={l.href} className={active ? "is-active" : ""} aria-current={active ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <a className="nav-contact" href={`mailto:${site.email}`}>Contact</a>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-cols">
        <p className="footer-lead">
          Say hello about a role, research, or anything security.{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul>
          <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          {site.resume && <li><a href={site.resume}>Résumé</a></li>}
        </ul>
        <ul>
          <li>Pittsburgh, PA</li>
          <li className="grey">New York, NY from 2027</li>
        </ul>
      </div>
      <Logo word className="footer-word" />
      <div className="footer-base">
        <span>©{new Date().getFullYear()}</span>
        <span>Ein Jeong</span>
      </div>
    </footer>
  );
}
