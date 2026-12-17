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

      <div className="pad">
        <div className="info-grid about-info">
          <h2 className="statement-h">Information</h2>
          <div className="info-col">
            <h3>Contact</h3>
            <ul>
              <li><a href={`mailto:${site.email}`}>Mail</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
          <div className="info-col">
            <h3>Education</h3>
            <ul>
              <li>{about.education.school}</li>
              <li className="grey">{about.education.degree}</li>
              <li className="grey">{about.education.when}</li>
            </ul>
          </div>
          {about.tools.map((t) => (
            <div key={t.group} className="info-col">
              <h3>{t.group}</h3>
              <ul>
                {t.items.split(",").map((x) => (
                  <li key={x} className="grey">{x.trim()}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="info-col">
            <h3>Off the clock</h3>
            <ul>
              {about.hobbies.map((x) => (
                <li key={x} className="grey">{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Timeline places={about.places} outlines={outlines} />
    </main>
  );
}
