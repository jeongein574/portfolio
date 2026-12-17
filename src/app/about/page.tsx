import type { Metadata } from "next";
import Image from "next/image";
import { about, site } from "@/content";
import { Reveal } from "@/components/Motion";

export const metadata: Metadata = { title: "About | Ein Jeong" };

export default function AboutPage() {
  return (
    <main className="page dark about-page">
      <div className="pad">
        <h1 className="statement about-statement">
          <span className="about-name">Ein Jeong</span>
          <span className="about-inline" aria-hidden="true">
            <Image src="/img/portrait.jpg" alt="" width={1100} height={1650} sizes="140px" />
          </span>{" "}
          {about.paragraphs[0]} <span className="grey">{about.paragraphs[1]}</span>
        </h1>

        <Reveal className="about-photo">
          <Image src="/img/desk.jpg" alt="Ein working at a desk with notes and a laptop" width={1400} height={1120} sizes="(max-width: 760px) 100vw, 40vw" />
        </Reveal>

        <div className="info-grid about-info">
          <h2 className="statement-h">Information</h2>
          <div className="info-col">
            <h3>Contact</h3>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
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
                {t.items.split(/,|;/).map((x) => (
                  <li key={x} className="grey">{x.trim()}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="info-col">
            <h3>Off the clock</h3>
            <ul>
              {["Jazz piano", "Violin", "Tennis", "Swimming", "Photography", "Travel"].map((x) => (
                <li key={x} className="grey">{x}</li>
              ))}
            </ul>
          </div>
          <div className="info-col">
            <h3>Honors</h3>
            <ul>
              {about.honors.map((h) => (
                <li key={h.name} className="grey">{h.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
