import type { Metadata } from "next";
import Link from "next/link";
import { geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import world from "world-atlas/countries-110m.json";
import { countries } from "@/travel";
import TravelMap from "@/components/TravelMap";

export const metadata: Metadata = { title: "Travel log | Ein Jeong" };

const W = 960;
const H = 470;

function buildMap() {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
  // Drop Antarctica so the map isn't mostly ice.
  fc.features = fc.features.filter((f) => f.id !== "010");
  const projection = geoEqualEarth().fitExtent([[0, 8], [W, H - 4]], fc);
  const path = geoPath(projection);
  const shapes = fc.features.map((f, i) => ({ id: String(f.id ?? `x${i}`), d: path(f) ?? "" }));
  const pins = countries.map((c) => {
    const [x, y] = projection([c.lon, c.lat]) ?? [0, 0];
    return { name: c.name, x: +x.toFixed(1), y: +y.toFixed(1) };
  });
  return { shapes, pins };
}

export default function TravelPage() {
  const { shapes, pins } = buildMap();
  return (
    <main className="subpage wrap">
      <p className="back"><Link href="/">Back to the laptop</Link></p>
      <h1 className="sub-title">Travel log</h1>
      <p className="sub-lead">I love traveling. Each pin is a country I’ve been to, with the photos I took there.</p>
      <TravelMap width={W} height={H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} />
    </main>
  );
}
