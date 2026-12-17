import type { Metadata } from "next";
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
  // lon/lat boxes for the zoom buttons: [west, south, east, north]
  const lonLat: Record<string, [number, number, number, number]> = {
    Europe: [-26, 35, 42, 71],
    Asia: [95, 5, 150, 45],
    Americas: [-125, 10, -60, 55],
  };
  const regionOf = (lon: number, lat: number) =>
    Object.keys(lonLat).find((r) => {
      const [w, s, e, n] = lonLat[r];
      return lon >= w && lon <= e && lat >= s && lat <= n;
    }) ?? "World";
  const pins = countries.map((c) => {
    const [x, y] = projection([c.lon, c.lat]) ?? [0, 0];
    return { name: c.name, x: +x.toFixed(1), y: +y.toFixed(1), region: regionOf(c.lon, c.lat) };
  });
  const box = (w: number, s: number, e: number, n: number) => {
    const [x0, y0] = projection([w, n]) ?? [0, 0];
    const [x1, y1] = projection([e, s]) ?? [W, H];
    const [x2] = projection([w, s]) ?? [0, 0];
    const [x3] = projection([e, n]) ?? [W, 0];
    const left = Math.min(x0, x2), right = Math.max(x1, x3);
    return [+left.toFixed(1), +y0.toFixed(1), +(right - left).toFixed(1), +(y1 - y0).toFixed(1)] as [number, number, number, number];
  };
  const regions = {
    World: [0, 0, W, H] as [number, number, number, number],
    Europe: box(...lonLat.Europe),
    Asia: box(...lonLat.Asia),
    Americas: box(...lonLat.Americas),
  };
  return { shapes, pins, regions };
}

export default function TravelPage() {
  const { shapes, pins, regions } = buildMap();
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Travel log. <span className="grey">I love traveling. {countries.length} countries so far; each pin holds the photos I took there.</span>
      </h1>
      <TravelMap width={W} height={H} shapes={shapes} visited={countries.map((c) => c.iso)} pins={pins} countries={countries} regions={regions} />
    </main>
  );
}
