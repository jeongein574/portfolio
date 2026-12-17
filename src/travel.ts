// Travel log data. Add a country by copying an entry; add photos to its "photos" list.
//
// Photos: put image files in public/travel/<folder>/ (e.g. public/travel/japan/kyoto-1.jpg)
// and list them below with src "/travel/japan/kyoto-1.jpg".
//
// iso: the country's ISO 3166 numeric code (it shades the country on the map).
//   Find it at https://en.wikipedia.org/wiki/ISO_3166-1_numeric  (e.g. Japan 392, France 250)
// lat / lon: where the pin goes. These start at each country's capital or a main city;
//   change them to a city you actually visited if you like.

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
    name: "Japan",
    iso: "392",
    lat: 35.68,
    lon: 139.69,
    photos: [],
  },
  {
    name: "Philippines",
    iso: "608",
    lat: 14.6,
    lon: 120.98,
    photos: [],
  },
  {
    name: "Hong Kong",
    iso: "344",
    lat: 22.32,
    lon: 114.17,
    photos: [],
  },
  {
    name: "United Kingdom",
    iso: "826",
    lat: 51.51,
    lon: -0.13,
    photos: [],
  },
  {
    name: "France",
    iso: "250",
    lat: 48.86,
    lon: 2.35,
    photos: [],
  },
  {
    name: "Italy",
    iso: "380",
    lat: 43.77,
    lon: 11.26,
    photos: [],
  },
  {
    name: "Vatican City",
    iso: "336",
    lat: 41.9,
    lon: 12.45,
    photos: [],
  },
  {
    name: "Germany",
    iso: "276",
    lat: 52.52,
    lon: 13.4,
    photos: [],
  },
  {
    name: "Austria",
    iso: "040",
    lat: 48.21,
    lon: 16.37,
    photos: [],
  },
  {
    name: "Switzerland",
    iso: "756",
    lat: 47.37,
    lon: 8.54,
    photos: [],
  },
  {
    name: "Netherlands",
    iso: "528",
    lat: 52.37,
    lon: 4.9,
    photos: [],
  },
  {
    name: "Luxembourg",
    iso: "442",
    lat: 49.61,
    lon: 6.13,
    photos: [],
  },
  {
    name: "Belgium",
    iso: "056",
    lat: 50.85,
    lon: 4.35,
    photos: [],
  },
  {
    name: "Spain",
    iso: "724",
    lat: 40.42,
    lon: -3.7,
    photos: [],
  },
  {
    name: "Greece",
    iso: "300",
    lat: 37.98,
    lon: 23.73,
    photos: [],
  },
  {
    name: "Iceland",
    iso: "352",
    lat: 64.15,
    lon: -21.94,
    photos: [],
  },
  {
    name: "Denmark",
    iso: "208",
    lat: 55.68,
    lon: 12.57,
    photos: [],
  },
  {
    name: "Czechia",
    iso: "203",
    lat: 50.08,
    lon: 14.44,
    photos: [],
  },
  {
    name: "Norway",
    iso: "578",
    lat: 59.91,
    lon: 10.75,
    photos: [],
  },
  {
    name: "Poland",
    iso: "616",
    lat: 52.23,
    lon: 21.01,
    photos: [],
  },
  {
    name: "Russia",
    iso: "643",
    lat: 55.76,
    lon: 37.62,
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
  {
    name: "Canada",
    iso: "124",
    lat: 45.42,
    lon: -75.7,
    photos: [],
  },
  {
    name: "Mexico",
    iso: "484",
    lat: 19.43,
    lon: -99.13,
    photos: [],
  },
];

export const allPhotos = countries.flatMap((c) => c.photos.map((p) => ({ ...p, country: c.name })));
