import type { Metadata } from "next";
import Image from "next/image";
import { about, site } from "@/content";
import Timeline from "@/components/Timeline";
import { placeOutlines } from "@/lib/countryOutlines";

export const metadata: Metadata = { title: "About | Ein Jeong" };

export default function AboutPage() {
  const outlines = placeOutlines(about.places);
  return (
    <main className="page dark about-page">
      <div className="pad about-hero">
        <figure className="about-portrait">
          <Image src="/img/portrait.jpg" alt="Portrait of Ein Jeong" width={1100} height={1650} priority sizes="(max-width: 760px) 70vw, 30vw" />
        </figure>
        <div>
          <h1 className="statement about-statement">
            Ein Jeong. {about.paragraphs[0]} <span className="grey">{about.paragraphs[1]}</span>
          </h1>
        </div>
      </div>

      <section className="pad info-long" aria-labelledby="info-h">
        <h2 id="info-h" className="info-long-h">Information</h2>
        <div className="info-long-body">
          <div className="info-block">
            <h3>Contact</h3>
            <dl>
              <dt>Mail</dt>
              <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
              <dt>LinkedIn</dt>
              <dd><a href={site.linkedin} target="_blank" rel="noreferrer">{site.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></dd>
              <dt>GitHub</dt>
              <dd><a href={site.github} target="_blank" rel="noreferrer">{site.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></dd>
              <dt>Instagram</dt>
              <dd><a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle}</a></dd>
            </dl>
          </div>
          <div className="info-block">
            <h3>Education</h3>
            <dl>
              <dt>{about.education.school}</dt>
              <dd>{about.education.degree}</dd>
              <dd>{about.education.when}</dd>
            </dl>
          </div>
          {about.tools.map((t) => (
            <div key={t.group} className="info-block">
              <h3>{t.group}</h3>
              <ul>
                {t.items.split(",").map((x) => (
                  <li key={x}>{x.trim()}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="info-block">
            <h3>Off the clock</h3>
            <ul>
              {about.hobbies.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Timeline places={about.places} outlines={outlines} />
    </main>
  );
}
