import { geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import world from "world-atlas/countries-110m.json";
import { countries } from "@/travel";

export const MAP_W = 960;
export const MAP_H = 470;

// lon/lat boxes for the zoom buttons: [west, south, east, north]
const lonLat: Record<string, [number, number, number, number]> = {
  Europe: [-26, 35, 42, 71],
  Asia: [95, 5, 150, 45],
  Americas: [-125, 10, -60, 55],
};

/** Projects the world map and the travel pins at build time. */
export function buildWorldMap() {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
  fc.features = fc.features.filter((f) => f.id !== "010"); // no Antarctica
  const projection = geoEqualEarth().fitExtent([[0, 8], [MAP_W, MAP_H - 4]], fc);
  const path = geoPath(projection);
  const shapes = fc.features.map((f, i) => ({ id: String(f.id ?? `x${i}`), d: path(f) ?? "" }));

  const regionOf = (lon: number, lat: number) =>
    Object.keys(lonLat).find((r) => {
      const [w, s, e, n] = lonLat[r];
      return lon >= w && lon <= e && lat >= s && lat <= n;
    }) ?? "World";
  const pins = countries.map((c) => {
    const [x, y] = projection([c.lon, c.lat]) ?? [0, 0];
    return { name: c.name, x: +x.toFixed(1), y: +y.toFixed(1), region: regionOf(c.lon, c.lat) };
  });

  const box = ([w, s, e, n]: [number, number, number, number]) => {
    const [x0, y0] = projection([w, n]) ?? [0, 0];
    const [x1, y1] = projection([e, s]) ?? [MAP_W, MAP_H];
    const [x2] = projection([w, s]) ?? [0, 0];
    const [x3] = projection([e, n]) ?? [MAP_W, 0];
    const left = Math.min(x0, x2);
    const right = Math.max(x1, x3);
    return [+left.toFixed(1), +y0.toFixed(1), +(right - left).toFixed(1), +(y1 - y0).toFixed(1)] as [number, number, number, number];
  };
  const regions: Record<string, [number, number, number, number]> = {
    World: [0, 0, MAP_W, MAP_H],
    Europe: box(lonLat.Europe),
    Asia: box(lonLat.Asia),
    Americas: box(lonLat.Americas),
  };
  return { shapes, pins, regions };
}
