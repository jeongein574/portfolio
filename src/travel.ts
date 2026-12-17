// Travel log data. Add a country by copying an entry; add photos to its "photos" list.
//
// Photos: put image files in public/travel/<folder>/ (e.g. public/travel/japan/kyoto-1.jpg)
// and list them below with src "/travel/japan/kyoto-1.jpg".
//
// iso: the country's ISO 3166 numeric code (it shades the country on the map).
//   Find it at https://en.wikipedia.org/wiki/ISO_3166-1_numeric  (e.g. Japan 392, France 250)
// lat / lon: where the pin goes (a city you visited works well).

export type Photo = {
  src: string;
  date: string; // e.g. "2025-07-14" or "July 2025"
  place: string; // e.g. "Kyoto"
  caption?: string;
};

export type Country = {
  name: string;
  iso: string;
  lat: number;
  lon: number;
  note?: string;
  photos: Photo[];
};

export const countries: Country[] = [
  {
    name: "South Korea",
    iso: "410",
    lat: 37.57,
    lon: 126.98,
    note: "Home. Seoul, where I grew up and interned.",
    photos: [],
  },
  {
    name: "United States",
    iso: "840",
    lat: 40.44,
    lon: -79.99,
    note: "Pittsburgh for CMU, and New York next.",
    photos: [],
  },
];

export const allPhotos = countries.flatMap((c) => c.photos.map((p) => ({ ...p, country: c.name })));
