import Image from "next/image";
import Link from "next/link";
import { intro, thread, groups, projects, about } from "@/content";
import Hero from "@/components/Hero";
import { Roles } from "@/components/Roles";
import { HashRing, RaftLogs, MapPins } from "@/components/visuals";

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="hello" className="hello wrap" aria-label="Introduction">
        <div className="hello-text">
          <h1 className="statement">{intro.statement}</h1>
          <p className="detail">{intro.detail}</p>
          <p className="now">{intro.now}</p>
        </div>
        <figure className="hello-portrait">
          <Image src="/img/portrait.jpg" alt="Portrait of Ein Jeong" width={1100} height={1650} sizes="(max-width: 760px) 70vw, 26vw" />
        </figure>
      </section>

      <section className="thread wrap" aria-labelledby="thread-h">
        <h2 id="thread-h" className="eyebrowless">How it fits together</h2>
        <div className="thread-cols">
          {thread.map((t) => (
            <div key={t.heading} className="thread-col">
              <h3>{t.heading}</h3>
              <p>{t.text}</p>
              <p className="proof">{t.proof.join(", then ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="wrap section" aria-labelledby="exp-h">
        <h2 id="exp-h" className="h2">Experience</h2>
        {groups.map((g) => (
          <div key={g.id} className="group">
            <div className="group-head">
              <h3>{g.heading}</h3>
              <p>
                {g.blurb}
                {g.id === "campus" && <> <Link href="/cmu">More on my CMU page</Link></>}
                {g.id === "research" && <> <Link href="/research">More on my research page</Link></>}
              </p>
            </div>
            <Roles roles={g.roles} />
          </div>
        ))}
      </section>

      <section id="projects" className="wrap section" aria-labelledby="projects-h">
        <h2 id="projects-h" className="h2">Projects</h2>
        <div className="tiles">
          {projects.map((p) => (
            <article key={p.slug} className="tile">
              <div className={`tile-visual ${typeof p.visual === "object" ? "is-shot" : ""}`}>
                {p.visual === "ring" && <HashRing />}
                {p.visual === "raft" && <RaftLogs />}
                {!p.visual && <MapPins />}
                {typeof p.visual === "object" && (
                  <Image src={p.visual.src} alt={p.visual.alt} width={1400} height={760} sizes="(max-width: 760px) 100vw, 45vw" />
                )}
              </div>
              <h3>{p.name}</h3>
              <p className="what">{p.what}</p>
              <p className="context">{p.context}</p>
              <p className="body">{p.body}</p>
              <p className="built">Built with {p.built}</p>
              {p.links && (
                <p className="project-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-dark" aria-labelledby="about-h">
        <div className="wrap">
          <h2 id="about-h" className="h2">About</h2>
          <div className="about">
            <figure className="about-photo">
              <Image src="/img/desk.jpg" alt="" width={1400} height={1120} sizes="(max-width: 760px) 100vw, 36vw" />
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
            </div>
            <div>
              <h3>Honors</h3>
              {about.honors.map((h) => (
                <div key={h.name}>
                  <p className="fact-main">{h.name}</p>
                  <p className="muted">{h.note}</p>
                </div>
              ))}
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
        </div>
      </section>
    </main>
  );
}
