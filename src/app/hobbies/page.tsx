import type { Metadata } from "next";
import { site } from "@/content";
import { countries } from "@/travel";
import { buildWorldMap, MAP_W, MAP_H } from "@/lib/worldMap";
import TravelMap from "@/components/TravelMap";

export const metadata: Metadata = { title: "Hobbies | Ein Jeong" };

export default function HobbiesPage() {
  const { shapes, pins, regions } = buildWorldMap();
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Hobbies. <span className="grey">Off the clock I travel, play music and take photos. I also play tennis and swim.</span>
      </h1>

      <nav className="hob-jump" aria-label="On this page">
        <a href="#travel">Travel</a>
        <a href="#music">Music</a>
        <a href="#photos">Photos</a>
      </nav>

      <section id="travel" className="hob-sec" aria-labelledby="travel-h">
        <div className="sec-head">
          <h2 id="travel-h" className="statement-h">Travel</h2>
          <p className="grey">{countries.length} countries so far. Each pin holds the photos I took there; hover over one to see them.</p>
        </div>
        <TravelMap width={MAP_W} height={MAP_H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} regions={regions} />
      </section>

      <section id="music" className="hob-sec" aria-labelledby="music-h">
        <div className="sec-head">
          <h2 id="music-h" className="statement-h">Music</h2>
          <p className="grey">I play jazz piano and violin.</p>
        </div>
        <div className="music-cards">
          <div className="music-card piano">
            <span className="keys" aria-hidden="true" />
            <h3>Jazz piano</h3>
          </div>
          <div className="music-card violin">
            <span className="strings" aria-hidden="true" />
            <h3>Violin</h3>
          </div>
        </div>
      </section>

      <section id="photos" className="hob-sec" aria-labelledby="photos-h">
        <div className="sec-head">
          <h2 id="photos-h" className="statement-h">Photos</h2>
          <p className="grey">My photo archive lives on Instagram.</p>
        </div>
        <a className="insta" href={site.instagram} target="_blank" rel="noreferrer">
          <span className="insta-handle">{site.instagramHandle}</span>
          <span className="insta-cta">Open my archive on Instagram</span>
        </a>
      </section>
    </main>
  );
}
