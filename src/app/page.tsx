import Link from "next/link";
import { intro, thread, groups, projects } from "@/content";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import { HeroVideo } from "@/components/Motion";

export default function Home() {
  const industry = groups.find((g) => g.id === "industry")!;
  const research = groups.find((g) => g.id === "research")!;
  const campus = groups.find((g) => g.id === "campus")!;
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

        <section className="pad pro" aria-labelledby="pro-h">
          <div className="sec-head">
            <h2 id="pro-h" className="statement-h">Professional<br />experience</h2>
            <p className="grey">Consulting, research and operations roles at companies.</p>
            <Link href="/experience" className="sec-link">All experience</Link>
          </div>
          <ol className="pro-list">
            {industry.roles.map((r) => (
              <li key={r.org}>
                <span className={`pro-when ${r.upcoming ? "upcoming" : ""}`}>{r.when}</span>
                <span className="pro-org">{r.org}</span>
                <span className="pro-role">{r.title}<span className="grey">{r.points[0]}</span></span>
                <span className="pro-place grey">{r.place}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="labs dark" aria-labelledby="labs-h">
          <div className="pad">
            <div className="sec-head">
              <h2 id="labs-h" className="statement-h">Research<br />labs</h2>
              <p className="grey">Three labs, from attacking language models to steering them.</p>
              <Link href="/research" className="sec-link">Research page</Link>
            </div>
            <ol className="lab-cards">
              {research.roles.map((r, i) => (
                <li key={r.org} className={`lab-card c${i}`}>
                  <span className="lab-when">{r.when}</span>
                  <h3>{r.org}</h3>
                  <p className="lab-role">{r.title}</p>
                  <p className="lab-line">{r.points[0]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pad campus" aria-labelledby="campus-h">
          <h2 id="campus-h" className="campus-h">At CMU</h2>
          <ul>
            {campus.roles.map((r) => (
              <li key={r.org}>
                <span>{r.org}</span> <span className="grey">{r.title.split(",")[0]}</span>
              </li>
            ))}
          </ul>
          <Link href="/cmu" className="sec-link">My CMU page</Link>
        </section>
      </div>
    </main>
  );
}
