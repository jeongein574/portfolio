import type { Metadata } from "next";
import { site } from "@/content";
import { countries } from "@/travel";
import { gallery } from "@/photos";
import { buildWorldMap, MAP_W, MAP_H } from "@/lib/worldMap";
import TravelMap from "@/components/TravelMap";
import FloatingGallery from "@/components/FloatingGallery";

export const metadata: Metadata = { title: "Hobbies | Ein Jeong" };

export default function HobbiesPage() {
  const { shapes, pins, regions } = buildWorldMap();
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Hobbies. <span className="grey">Travel, music and photos.</span>
      </h1>

      <nav className="hob-jump" aria-label="On this page">
        <a href="#travel">Travel</a>
        <a href="#music">Music</a>
        <a href="#photos">Photos</a>
      </nav>

      <section id="travel" className="hob-sec" aria-labelledby="travel-h">
        <h2 id="travel-h" className="statement-h hob-h">Travel</h2>
        <TravelMap width={MAP_W} height={MAP_H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} regions={regions} />
      </section>

      <section id="music" className="hob-sec" aria-labelledby="music-h">
        <h2 id="music-h" className="statement-h hob-h">Music</h2>
        <div className="music-cards">
          <div className="music-card piano">
            <span className="keys" aria-hidden="true" />
            <p className="music-years">10+ years</p>
            <h3>Piano</h3>
          </div>
          <div className="music-card violin">
            <span className="strings" aria-hidden="true" />
            <p className="music-years">10+ years</p>
            <h3>Violin</h3>
          </div>
          <div className="music-card jazz">
            <p className="music-years">On repeat</p>
            <h3>Jazz</h3>
            {site.jazzEmbed && (
              <iframe
                className="music-embed"
                src={site.jazzEmbed}
                title="A jazz playlist I like"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              />
            )}
          </div>
        </div>
      </section>

      <section id="photos" className="hob-sec" aria-labelledby="photos-h">
        <div className="photos-head">
          <h2 id="photos-h" className="statement-h hob-h">Photos</h2>
          <a className="insta-link" href={site.instagram} target="_blank" rel="noreferrer">
            {site.instagramHandle}
          </a>
        </div>
        {gallery.length > 0 ? (
          <FloatingGallery photos={gallery} profile={site.instagram} />
        ) : (
          <a className="insta" href={site.instagram} target="_blank" rel="noreferrer">
            <span className="insta-handle">{site.instagramHandle}</span>
            <span className="insta-cta">Open on Instagram</span>
          </a>
        )}
      </section>
    </main>
  );
}
