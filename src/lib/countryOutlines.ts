import { geoAlbersUsa, geoCentroid, geoDistance, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import world from "world-atlas/countries-50m.json";

export type Outline = { d: string; x: number; y: number };

const SIZE = 400;

/** A grey outline of each place's country with a dot where the city is (projected at build time). */
export function placeOutlines(places: { iso: string; lat: number; lon: number }[]): Outline[] {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry>;
  return places.map((p) => {
    let f = fc.features.find((x) => String(x.id) === p.iso) as Feature<Geometry> | undefined;
    if (!f) return { d: "", x: SIZE / 2, y: SIZE / 2 };
    // Keep only the land near the city, so far-off territories (the Dutch Caribbean
    // islands, for Wassenaar) don't shrink the country to a speck. Nearby islands like Jeju stay.
    if (p.iso !== "840" && f.geometry.type === "MultiPolygon") {
      const near = f.geometry.coordinates.filter(
        (poly) => geoDistance(geoCentroid({ type: "Polygon", coordinates: poly }), [p.lon, p.lat]) < 0.12,
      );
      if (near.length) f = { ...f, geometry: { type: "MultiPolygon", coordinates: near } };
    }
    // The US uses an Albers projection so the outline is the familiar lower-48 shape.
    const proj = p.iso === "840" ? geoAlbersUsa() : geoMercator();
    proj.fitExtent([[10, 10], [SIZE - 10, SIZE - 10]], f);
    const [x, y] = proj([p.lon, p.lat]) ?? [SIZE / 2, SIZE / 2];
    return { d: geoPath(proj)(f) ?? "", x: +x.toFixed(1), y: +y.toFixed(1) };
  });
}
