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
    photos: [
      { src: "/travel/korea/kpmg-seoul.jpg", place: "Seoul", date: "Summer 2026", caption: "At KPMG" },
      { src: "/travel/korea/jeju-graduation.jpg", place: "Jeju", date: "Jun 2023", caption: "Graduation at NLCS Jeju" },
      { src: "/travel/korea/jeju-polaroids.jpg", place: "Jeju", date: "Dec 2022", caption: "Christmas polaroids" },
      { src: "/travel/korea/world-ready.jpg", place: "Korea", date: "May 2022" },
      { src: "/travel/korea/jeju-class.jpg", place: "Jeju", date: "" },
      { src: "/travel/korea/monet-gallery.jpg", place: "Korea", date: "", caption: "Looking at a painting of Monet's garden" },
      { src: "/travel/korea/glass-stone.jpg", place: "Korea", date: "", caption: "A glass stone in front of a tall window" },
    ],
  },
  {
    name: "Japan",
    iso: "392",
    lat: 35.68,
    lon: 139.69,
    photos: [
      { src: "/travel/japan/shinjuku.jpg", place: "Shinjuku, Tokyo", date: "", caption: "The 3D cat billboard in the rain" },
      { src: "/travel/japan/tsukemen.jpg", place: "Tokyo", date: "", caption: "Tsukemen" },
      { src: "/travel/japan/peach-parfait.jpg", place: "Tokyo", date: "", caption: "A whole-peach parfait" },
      { src: "/travel/japan/manhole.jpg", place: "Tokyo", date: "", caption: "A cherry blossom manhole cover" },
    ],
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
    photos: [
      { src: "/travel/hong-kong/harbour-night.jpg", place: "Victoria Harbour", date: "Aug 2024", caption: "Hong Kong skyline at night" },
      { src: "/travel/hong-kong/escalator.jpg", place: "Mid-Levels escalator", date: "Aug 2024" },
      { src: "/travel/hong-kong/red-taxi.jpg", place: "Sheung Wan", date: "Aug 2024", caption: "A red taxi on my camera screen" },
    ],
  },
  {
    name: "United Kingdom",
    iso: "826",
    lat: 51.51,
    lon: -0.13,
    photos: [
      { src: "/travel/uk/st-pauls.jpg", place: "London", date: "Aug 2018", caption: "St Paul's Cathedral" },
      { src: "/travel/uk/london-eye.jpg", place: "London", date: "Aug 2018", caption: "The London Eye" },
      { src: "/travel/uk/tate-fountain.jpg", place: "Tate Modern, London", date: "Aug 2018", caption: "Duchamp's Fountain" },
      { src: "/travel/uk/poole.jpg", place: "Poole", date: "Jun 2019", caption: "Sunset over Poole Harbour" },
      { src: "/travel/uk/diner-polaroid.jpg", place: "England", date: "Jul 2019", caption: "A polaroid with friends" },
    ],
  },
  {
    name: "France",
    iso: "250",
    lat: 48.86,
    lon: 2.35,
    photos: [
      { src: "/travel/france/mont-saint-michel.jpg", place: "Mont-Saint-Michel", date: "Jun 2019" },
      { src: "/travel/france/paris-eiffel.jpg", place: "Paris", date: "", caption: "Me as a kid at the Eiffel Tower" },
    ],
  },
  {
    name: "Italy",
    iso: "380",
    lat: 43.77,
    lon: 11.26,
    photos: [
      { src: "/travel/italy/tre-cime.jpg", place: "Tre Cime, Dolomites", date: "", caption: "Hiking at Tre Cime di Lavaredo" },
      { src: "/travel/italy/venice.jpg", place: "Venice", date: "", caption: "Lunch by the Grand Canal" },
      { src: "/travel/italy/milan-sempione.jpg", place: "Milan", date: "", caption: "Parco Sempione" },
      { src: "/travel/italy/milan-espresso.jpg", place: "Milan", date: "", caption: "An espresso" },
    ],
  },
  {
    name: "Vatican City",
    iso: "336",
    lat: 41.9,
    lon: 12.45,
    photos: [
      { src: "/travel/vatican/st-peters.jpg", place: "St Peter's Square", date: "", caption: "St Peter's Basilica" },
    ],
  },
  {
    name: "Germany",
    iso: "276",
    lat: 52.52,
    lon: 13.4,
    photos: [
      { src: "/travel/germany/dresden.jpg", place: "Dresden", date: "Feb 2019", caption: "Dresden Cathedral" },
    ],
  },
  {
    name: "Austria",
    iso: "040",
    lat: 48.21,
    lon: 16.37,
    photos: [
      { src: "/travel/austria/hallstatt.jpg", place: "Hallstatt", date: "Jan 2019", caption: "A snowy street in Hallstatt" },
      { src: "/travel/austria/hallstatt-swan.jpg", place: "Hallstatt", date: "Jan 2019", caption: "A swan on the lake in the snow" },
      { src: "/travel/austria/alps-road.jpg", place: "Salzkammergut", date: "Dec 2018", caption: "Snowy forest from the car" },
    ],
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
    photos: [
      { src: "/travel/netherlands/tulips.jpg", place: "Bulb fields", date: "Apr 2020", caption: "Pink tulip fields" },
      { src: "/travel/netherlands/binnenhof.jpg", place: "The Hague", date: "May 2021", caption: "The Binnenhof" },
      { src: "/travel/netherlands/madurodam.jpg", place: "Madurodam, The Hague", date: "Aug 2020" },
      { src: "/travel/netherlands/golf.jpg", place: "Netherlands", date: "Jun 2021", caption: "Teeing off" },
      { src: "/travel/netherlands/park.jpg", place: "Netherlands", date: "Jun 2020", caption: "Jumping with friends in the park" },
      { src: "/travel/netherlands/ice-skating.jpg", place: "Netherlands", date: "", caption: "Ice skating with friends" },
      { src: "/travel/netherlands/cat-piano.jpg", place: "Wassenaar", date: "Mar 2021", caption: "My cat by the piano" },
      { src: "/travel/netherlands/flowers.jpg", place: "Wassenaar", date: "Feb 2019", caption: "Flowers at home" },
    ],
  },
  {
    name: "Luxembourg",
    iso: "442",
    lat: 49.61,
    lon: 6.13,
    photos: [
      { src: "/travel/luxembourg/grund.jpg", place: "Luxembourg City", date: "Jul 2018", caption: "The Grund and the old city walls" },
    ],
  },
  {
    name: "Belgium",
    iso: "056",
    lat: 50.85,
    lon: 4.35,
    photos: [
      { src: "/travel/belgium/brussels.jpg", place: "Brussels", date: "Aug 2018", caption: "Brussels Town Hall" },
    ],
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
    photos: [
      { src: "/travel/greece/parthenon.jpg", place: "Athens", date: "Oct 2019", caption: "The Parthenon" },
      { src: "/travel/greece/odeon.jpg", place: "Athens", date: "Oct 2019", caption: "Odeon of Herodes Atticus" },
      { src: "/travel/greece/metropolitan-cathedral.jpg", place: "Athens", date: "Oct 2019", caption: "Athens Metropolitan Cathedral" },
      { src: "/travel/greece/vouliagmeni.jpg", place: "Lake Vouliagmeni", date: "Oct 2019" },
      { src: "/travel/greece/ginger-cat.jpg", place: "Greece", date: "Oct 2019", caption: "A ginger cat" },
    ],
  },
  {
    name: "Iceland",
    iso: "352",
    lat: 64.15,
    lon: -21.94,
    photos: [
      { src: "/travel/iceland/aurora-three.jpg", place: "Iceland", date: "Dec 2019", caption: "Three of us under the northern lights" },
      { src: "/travel/iceland/aurora.jpg", place: "Iceland", date: "Dec 2019", caption: "Northern lights" },
      { src: "/travel/iceland/black-sand-beach.jpg", place: "Reynisfjara", date: "Dec 2019", caption: "Black sand beach" },
      { src: "/travel/iceland/blue-lagoon.jpg", place: "Blue Lagoon", date: "Jan 2020" },
    ],
  },
  {
    name: "Denmark",
    iso: "208",
    lat: 55.68,
    lon: 12.57,
    photos: [
      { src: "/travel/denmark/nyhavn.jpg", place: "Copenhagen", date: "Apr 2019", caption: "Nyhavn" },
      { src: "/travel/denmark/design-museum.jpg", place: "Copenhagen", date: "Apr 2019", caption: "Chairs at a design museum" },
    ],
  },
  {
    name: "Czechia",
    iso: "203",
    lat: 50.08,
    lon: 14.44,
    photos: [
      { src: "/travel/czechia/strahov-library.jpg", place: "Prague", date: "Feb 2019", caption: "Strahov Library" },
      { src: "/travel/czechia/st-vitus.jpg", place: "Prague", date: "Feb 2019", caption: "Stained glass in St Vitus Cathedral" },
      { src: "/travel/czechia/cesky-krumlov.jpg", place: "Český Krumlov", date: "Feb 2019" },
    ],
  },
  {
    name: "Norway",
    iso: "578",
    lat: 59.91,
    lon: 10.75,
    photos: [
      { src: "/travel/norway/naeroyfjord.jpg", place: "Nærøyfjord", date: "Dec 2019", caption: "Mountains reflected in the fjord" },
    ],
  },
  {
    name: "Poland",
    iso: "616",
    lat: 52.23,
    lon: 21.01,
    photos: [
      { src: "/travel/poland/krakow-wawel.jpg", place: "Kraków", date: "Feb 2020", caption: "Wawel Cathedral" },
    ],
  },
  {
    name: "Russia",
    iso: "643",
    lat: 55.76,
    lon: 37.62,
    photos: [
      { src: "/travel/russia/st-basils.jpg", place: "Moscow", date: "Oct 2019", caption: "St Basil's Cathedral" },
      { src: "/travel/russia/ballet.jpg", place: "Moscow", date: "Oct 2019", caption: "Curtain call at the ballet" },
    ],
  },
  {
    name: "United States",
    iso: "840",
    lat: 40.44,
    lon: -79.99,
    note: "Pittsburgh for CMU, and New York next.",
    photos: [
      { src: "/travel/us/la-jolla.jpg", place: "La Jolla", date: "Mar 2026", caption: "By the water in La Jolla" },
      { src: "/travel/us/los-angeles.jpg", place: "Los Angeles", date: "Mar 2026" },
      { src: "/travel/us/blue-note-la.jpg", place: "Blue Note, Los Angeles", date: "", caption: "Jazz at the Blue Note" },
      { src: "/travel/us/california-beach.jpg", place: "California", date: "", caption: "Walking into the surf" },
      { src: "/travel/us/aquarium.jpg", place: "California", date: "", caption: "At an aquarium" },
      { src: "/travel/us/new-york.jpg", place: "New York", date: "", caption: "Top of the Rock at night" },
      { src: "/travel/us/chicago.jpg", place: "Chicago", date: "", caption: "A rainy Michigan Avenue" },
      { src: "/travel/us/pacific-sunset.jpg", place: "La Jolla", date: "Mar 2026", caption: "Sunset over the Pacific" },
    ],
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
    photos: [
      { src: "/travel/mexico/el-arco-boat.jpg", place: "Cabo San Lucas", date: "", caption: "On a boat by El Arco with friends" },
      { src: "/travel/mexico/cabo-night.jpg", place: "Cabo San Lucas", date: "", caption: "By the sea at night" },
      { src: "/travel/mexico/cabo-snorkel.jpg", place: "Cabo San Lucas", date: "", caption: "Ready to snorkel" },
    ],
  },
];

export const allPhotos = countries.flatMap((c) => c.photos.map((p) => ({ ...p, country: c.name })));
