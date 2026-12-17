"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  // The nav blends with what's under it, so the butter highlight needs to know if that's dark or light.
  const ref = useRef<HTMLElement>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const y = el.getBoundingClientRect().height / 2;
      for (const n of document.elementsFromPoint(window.innerWidth / 2, y)) {
        if (el.contains(n)) continue;
        const c = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
        if (!c || (c.length > 3 && +c[3] < 0.5)) continue;
        setDark(0.299 * +c[0] + 0.587 * +c[1] + 0.114 * +c[2] < 128);
        return;
      }
      setDark(false);
    };
    check();
    const t = setTimeout(check, 400);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [path]);
  return (
    <header className={`nav ${dark ? "over-dark" : ""}`} ref={ref}>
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
      <a className="nav-contact" href={`mailto:${site.email}`}>Contact</a>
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
