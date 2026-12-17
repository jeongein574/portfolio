import { intro, thread, groups, projects } from "@/content";
import IntroCover from "@/components/IntroCover";
import WorkGrid from "@/components/WorkGrid";
import { HeroVideo } from "@/components/Motion";

export const metadata = { title: "Work | Ein Jeong" };

export default function Work() {
  const industry = groups.find((g) => g.id === "industry")!;
  const research = groups.find((g) => g.id === "research")!;
  const campus = groups.find((g) => g.id === "campus")!;
  return (
    <main>
      <IntroCover />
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

        <section id="experience" className="pad pro" aria-labelledby="pro-h">
          <div className="sec-head">
            <h2 id="pro-h" className="statement-h">Professional<br />experience</h2>
            <p className="grey">Security consulting, quantitative research and AI operations.</p>
          </div>
          <ol className="pro-list">
            {industry.roles.map((r) => (
              <li key={r.org}>
                <details>
                  <summary>
                    <span className={`pro-when ${r.upcoming ? "upcoming" : ""}`}>{r.when}</span>
                    <span className="pro-org">{r.org}</span>
                    <span className="pro-role">{r.title}<span className="grey">{r.points[0]}</span></span>
                    <span className="pro-place grey">{r.place}{r.points.length > 1 && <span className="toggle" aria-hidden="true" />}</span>
                  </summary>
                  {r.points.length > 1 && (
                    <ul className="pro-more">
                      {r.points.slice(1).map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section id="labs" className="labs dark" aria-labelledby="labs-h">
          <div className="pad">
            <div className="sec-head">
              <h2 id="labs-h" className="statement-h">Research<br />labs</h2>
              <p className="grey">From attacking language models to steering them.</p>
            </div>
            <ol className="lab-cards">
              {research.roles.map((r, i) => (
                <li key={r.org} className={`lab-card c${i}`}>
                  <span className="lab-when">{r.when}</span>
                  <h3>
                    {r.org}
                    {r.school && <span className="lab-school">{r.school}</span>}
                  </h3>
                  {r.pi && <p className="lab-pi">{r.pi}</p>}
                  <ul className="lab-points">
                    {r.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {r.link && <a className="lab-link" href={r.link.href}>{r.link.label}</a>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="campus" className="pad campus-sec" aria-labelledby="campus-h">
          <div className="sec-head">
            <h2 id="campus-h" className="statement-h">At CMU</h2>
            <p className="grey">Business Administration and Computer Science, class of 2027.</p>
          </div>
          <ol className="campus-cards">
            {campus.roles.map((r, i) => (
              <li key={r.org} className={`campus-card k${i}`}>
                <span className="lab-when">{r.when}</span>
                <h3>{r.org}</h3>
                <p className="lab-role">{r.title}</p>
                <ul className="lab-points">
                  {r.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
