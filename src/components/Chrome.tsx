"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";
import { site } from "@/content";

export function Logo({ className = "", word = false }: { className?: string; word?: boolean }) {
  return <span className={`logo ${word ? "logo-word" : ""} ${className}`} role="img" aria-label="Ein Jeong" />;
}

const links = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Hobbies", href: "/hobbies" },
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
            const active = path.startsWith(l.href);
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
      <div className="nav-end">
        <ThemeToggle />
        <a className="nav-contact" href={`mailto:${site.email}`}>Contact</a>
      </div>
    </header>
  );
}

export function Footer() {
  const path = usePathname();
  if (path === "/") return null; // the laptop page has no footer
  return (
    <footer id="contact" className="footer">
      <div className="footer-cols">
        <p className="footer-lead">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul>
          <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          {site.resume && <li><a href={site.resume}>Résumé</a></li>}
        </ul>
        <ul>
          <li>Pittsburgh, PA</li>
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
