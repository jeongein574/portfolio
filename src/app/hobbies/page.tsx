import type { Metadata } from "next";
import { site } from "@/content";
import { countries } from "@/travel";
import { latestPosts } from "@/lib/instagram";
import { buildWorldMap, MAP_W, MAP_H } from "@/lib/worldMap";
import TravelMap from "@/components/TravelMap";

export const metadata: Metadata = { title: "Hobbies | Ein Jeong" };

export const revalidate = 3600; // re-check Instagram for new posts every hour

export default async function HobbiesPage() {
  const { shapes, pins, regions } = buildWorldMap();
  const posts = await latestPosts(3);
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Hobbies. <span className="grey">Travel and photos.</span>
      </h1>

      <nav className="hob-jump" aria-label="On this page">
        <a href="#travel">Travel</a>
        <a href="#photos">Photos</a>
      </nav>

      <section id="travel" className="hob-sec" aria-labelledby="travel-h">
        <h2 id="travel-h" className="statement-h hob-h">Travel</h2>
        <TravelMap width={MAP_W} height={MAP_H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} regions={regions} />
      </section>


      <section id="photos" className="hob-sec" aria-labelledby="photos-h">
        <h2 id="photos-h" className="statement-h hob-h">Photos</h2>
        <ul className="insta-grid">
          {posts.map((p) => (
            <li key={p.href}>
              {p.image ? (
                <a href={p.href} target="_blank" rel="noreferrer" className="insta-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={`Instagram post from ${p.date}`} loading="lazy" />
                </a>
              ) : (
                <iframe
                  className="insta-embed"
                  src={`https://www.instagram.com/p/${p.code}/embed`}
                  title={`Instagram post from ${p.date}`}
                  loading="lazy"
                />
              )}
              <a href={p.href} target="_blank" rel="noreferrer" className="insta-date">{p.date}</a>
            </li>
          ))}
        </ul>
        <a className="insta-more" href={site.instagram} target="_blank" rel="noreferrer">
          More on Instagram, {site.instagramHandle}
        </a>
      </section>
    </main>
  );
}
