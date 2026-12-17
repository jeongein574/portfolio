import Link from "next/link";
import { site } from "@/content";

export function Logo({ className = "" }: { className?: string }) {
  return <span className={`logo ${className}`} role="img" aria-label="Ein Jeong" />;
}

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-logo" aria-label="Ein Jeong, home">
        <Logo />
      </Link>
      <nav aria-label="Main">
        <ul>
          <li><Link href="/#experience">Experience</Link></li>
          <li><Link href="/#projects">Projects</Link></li>
          <li><Link href="/#about">About</Link></li>
          <li><Link href="/travel">Travel</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
          {site.resume && (
            <li><a href={site.resume}>Résumé</a></li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-lead">Say hello about a role, research, or anything security.</p>
          <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>
          <ul className="footer-links">
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
            {site.resume && <li><a href={site.resume}>Résumé</a></li>}
          </ul>
        </div>
        <Logo className="footer-logo" />
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Ein Jeong</span>
          <span>Pittsburgh, PA</span>
        </div>
      </div>
    </footer>
  );
}
