import type { Metadata } from "next";
import { site } from "@/content";
import { countries } from "@/travel";
import { photos } from "@/photos";
import PhotoStrip from "@/components/PhotoStrip";
import { buildWorldMap, MAP_W, MAP_H } from "@/lib/worldMap";
import TravelMap from "@/components/TravelMap";
import TeaBags from "@/components/TeaBags";
import GuitarStrings from "@/components/GuitarStrings";

export const metadata: Metadata = { title: "Hobbies | Ein Jeong" };

export default function HobbiesPage() {
  const { shapes, pins, regions } = buildWorldMap();
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Hobbies. <span className="grey">I enjoy design, art, guitar, digital photography, cooking, drinking tea and travelling.</span>
      </h1>

      <nav className="hob-jump" aria-label="On this page">
        <a href="#travel">Travel</a>
        <a href="#tea">Tea</a>
        <a href="#music">Music</a>
        <a href="#photos">Photos</a>
      </nav>

      <section id="travel" className="hob-sec" aria-labelledby="travel-h">
        <h2 id="travel-h" className="statement-h hob-h">Travel</h2>
        <TravelMap width={MAP_W} height={MAP_H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} regions={regions} />
      </section>

      <section id="tea" className="hob-sec hob-pair" aria-labelledby="tea-h">
        <TeaBags />
        <div className="hob-text">
          <h2 id="tea-h" className="statement-h hob-h">Tea</h2>
          <p className="grey">Green, Earl Grey or chamomile.</p>
          <p className="hob-hint">Click a tea bag to shake it.</p>
        </div>
      </section>

      <section id="music" className="hob-sec hob-pair" aria-labelledby="music-h">
        <GuitarStrings />
        <div className="hob-text">
          <h2 id="music-h" className="statement-h hob-h">Music</h2>
          <p className="grey">I played piano and violin, and now I’m learning guitar. I enjoy going to jazz bars.</p>
          <p className="hob-hint">Click a string, or drag across them to strum.</p>
        </div>
      </section>

      <section id="photos" className="photos-band" aria-labelledby="photos-h">
        <h2 id="photos-h" className="photos-line">
          My catalogue raisonné.
          <br />
          See more at{" "}
          <a href={site.instagram} target="_blank" rel="noreferrer">
            {site.instagramHandle}
          </a>
          .
        </h2>
        {photos.length > 0 && <PhotoStrip photos={photos} />}
      </section>
    </main>
  );
}
