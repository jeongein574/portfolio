import Link from "next/link";
import { intro, thread, groups, projects } from "@/content";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import { HeroVideo } from "@/components/Motion";

export default function Home() {
  return (
    <main>
      <Hero />

      <div id="site" className="site">
        <section className="top-media" aria-label="Ein Jeong">
          <HeroVideo />
        </section>

        <section className="pad statement-block" aria-label="Introduction">
          <h1 className="statement">
            Ein Jeong works where AI, security and operations meet.{" "}
            <span className="grey">
              {intro.detail} {intro.now}
            </span>
          </h1>
        </section>

        <section className="pad thread" aria-label="How it fits together">
          {thread.map((t) => (
            <div key={t.heading}>
              <h2>{t.heading}</h2>
              <p className="grey">{t.text}</p>
            </div>
          ))}
        </section>

        <section id="work" className="pad work" aria-label="Selected work">
          <WorkGrid projects={projects} />
        </section>

        <section className="info dark" aria-labelledby="exp-h">
          <div className="pad info-grid">
            <h2 id="exp-h" className="statement-h">Experience</h2>
            {groups.map((g) => (
              <div key={g.id} className="info-col">
                <h3>{g.heading}</h3>
                <ul>
                  {g.roles.map((r) => (
                    <li key={r.org + r.when}>
                      <span>{r.org}</span>
                      <span className="grey">{r.title}</span>
                      <span className="grey">{r.when}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="info-more">
              <Link href="/experience">Full experience</Link>
              <Link href="/research">Research</Link>
              <Link href="/cmu">At CMU</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
