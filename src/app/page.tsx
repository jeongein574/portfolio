import Image from "next/image";
import { site, intro, thread, groups, projects, about } from "@/content";
import { HashRing, RaftLogs } from "@/components/visuals";

const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Name() {
  const letters = Array.from(site.name);
  return (
    <h1 className="name" aria-label={site.name}>
      {letters.map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 45}ms` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </h1>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#experience">
        Skip to experience
      </a>

      <header className="top wrap">
        <a href="#" className="top-name">
          Ein Jeong
        </a>
        <nav aria-label="Sections">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            {site.resume && (
              <li>
                <a href={site.resume} className="pill">
                  Résumé
                </a>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <Name />
          <div className="hero-row">
            <div className="hero-text">
              <p className="statement">{intro.statement}</p>
              <p className="detail">{intro.detail}</p>
              <p className="now">
                <span className="dot" aria-hidden="true" />
                {intro.now}
              </p>
            </div>
            <figure className="portrait">
              <Image
                src="/img/portrait.jpg"
                alt="Portrait of Ein Jeong"
                width={1100}
                height={1650}
                priority
                sizes="(max-width: 760px) 60vw, 30vw"
              />
            </figure>
          </div>
        </section>

        <section className="thread" aria-labelledby="thread-h">
          <div className="wrap">
            <h2 id="thread-h" className="h2">
              The through line
            </h2>
            <div className="thread-cols">
              {thread.map((t) => (
                <div key={t.heading} className="thread-col">
                  <h3>{t.heading}</h3>
                  <p>{t.text}</p>
                  <ul>
                    {t.proof.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="wrap section" aria-labelledby="exp-h">
          <h2 id="exp-h" className="h2">
            Experience
          </h2>
          {groups.map((g) => (
            <div key={g.id} className="group" aria-labelledby={`${g.id}-h`}>
              <div className="group-head">
                <h3 id={`${g.id}-h`}>{g.heading}</h3>
                <p>{g.blurb}</p>
              </div>
              <ol className="roles">
                {g.roles.map((r) => (
                  <li key={r.org + r.when}>
                    <details>
                      <summary>
                        <span className={`when ${r.upcoming ? "upcoming" : ""}`}>{r.when}</span>
                        <span className="role">
                          <span className="title">{r.title}</span>
                          <span className="org">{r.org}</span>
                        </span>
                        <span className="place">{r.place}</span>
                        <span className="toggle" aria-hidden="true" />
                      </summary>
                      <div className="role-body">
                        <ul>
                          {r.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                        <p className="role-links">
                          {r.orgHref && (
                            <a href={r.orgHref} target="_blank" rel="noreferrer">
                              {r.org} website
                            </a>
                          )}
                          {r.link && <a href={r.link.href}>{r.link.label}</a>}
                        </p>
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section id="projects" className="wrap section" aria-labelledby="projects-h">
          <h2 id="projects-h" className="h2">
            Projects
          </h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.slug} className={`project ${p.visual ? "has-visual" : ""}`}>
                <div className="project-text">
                  <h3>{p.name}</h3>
                  <p className="what">{p.what}</p>
                  <p className="context">{p.context}</p>
                  <p className="body">{p.body}</p>
                  <p className="built">Built with {p.built}</p>
                  {p.links && (
                    <p className="project-links">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </p>
                  )}
                </div>
                {p.visual && (
                  <div className={`project-visual ${typeof p.visual === "string" ? "is-diagram" : "is-shot"}`}>
                    {p.visual === "ring" && <HashRing />}
                    {p.visual === "raft" && <RaftLogs />}
                    {typeof p.visual === "object" && (
                      <Image src={p.visual.src} alt={p.visual.alt} width={1400} height={760} sizes="(max-width: 760px) 100vw, 45vw" />
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap section" aria-labelledby="about-h">
          <h2 id="about-h" className="h2">
            About
          </h2>
          <div className="about">
            <figure className="desk">
              <Image src="/img/desk.jpg" alt="Ein working at a desk with notes and a laptop" width={1400} height={1120} sizes="(max-width: 760px) 100vw, 40vw" />
            </figure>
            <div className="about-text">
              {about.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>

          <div className="facts">
            <div>
              <h3>Education</h3>
              <p className="fact-main">{about.education.school}</p>
              <p>{about.education.degree}</p>
              <p className="muted">{about.education.when}</p>
              <p className="muted small">Courses include {about.education.courses}.</p>
            </div>
            <div>
              <h3>Honors</h3>
              <ul>
                {about.honors.map((h) => (
                  <li key={h.name}>
                    <p className="fact-main">{h.name}</p>
                    <p className="muted small">{h.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Skills</h3>
              <dl>
                {about.tools.map((t) => (
                  <div key={t.group}>
                    <dt>{t.group}</dt>
                    <dd>{t.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <p className="contact-lead">Want to talk about a role, research, or security? Email me.</p>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="contact-row">
            <ul>
              <li>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              {site.resume && (
                <li>
                  <a href={site.resume}>Résumé</a>
                </li>
              )}
            </ul>
            <p>Pittsburgh, PA</p>
          </div>
        </div>
      </footer>
    </>
  );
}
