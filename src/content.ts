// All the words on the site live here. Edit this file to update content.

export const site = {
  name: "Ein Jeong",
  url: "https://einjeong.com",
  email: "jeongein574@gmail.com",
  github: "https://github.com/jeongein574",
  linkedin: "https://www.linkedin.com/in/einjeong/",
  // Put your current résumé at public/resume.pdf and set this to "/resume.pdf".
  // While it is null, the Résumé link is hidden.
  resume: null as string | null,
  instagram: "https://www.instagram.com/catraisonne/",
  instagramHandle: "@catraisonne",
  // Optional: a YouTube or Spotify embed link for a jazz playlist you like, shown in the Music section.
  // e.g. "https://open.spotify.com/embed/playlist/..." or "https://www.youtube.com/embed/videoseries?list=..."
  jazzEmbed: null as string | null,
  description:
    "Ein Jeong works on AI security and operations. Senior at Carnegie Mellon, researching at CMU CyLab, joining Surge AI as a Product Operations Manager.",
};

export const intro = {
  statement: "Ein Jeong works on AI security and operations.",
  detail:
    "I’m a senior at Carnegie Mellon studying Business Administration and Computer Science, and doing research at CMU CyLab on getting language models to show what they know.",
  now: "After graduation I’m moving to New York to join Surge AI as a Product Operations Manager.",
};

// Stickers on the laptop lid. To use your own artwork (e.g. an official logo),
// replace the PNG in public/stickers/ with the same name, or change "image".
// x, z: position on the lid (x: -1.4..1.4 left to right, z: 0.15..2.05 hinge to front edge).
// size: width in scene units. rot: tilt in degrees.
export type Sticker = {
  id: string;
  image: string;
  aspect: number; // height / width of the image
  x: number;
  z: number;
  size: number;
  rot: number;
  title: string;
  subtitle: string;
  lines: string[];
  link?: { label: string; href: string };
};

export const stickers: Sticker[] = [
  {
    id: "cmu",
    image: "/stickers/cmu.png",
    aspect: 1,
    x: -0.95,
    z: 0.72,
    size: 0.72,
    rot: -8,
    title: "Carnegie Mellon University",
    subtitle: "BS in Business Administration, Computer Science, 2023 – 2027",
    lines: ["Alpha Kappa Psi", "Business Technology Group", "American Marketing Association"],
    link: { label: "See my CMU activities", href: "/work#campus" },
  },
  {
    id: "kpmg",
    image: "/stickers/kpmg.png",
    aspect: 0.933,
    x: 0.55,
    z: 0.55,
    size: 0.78,
    rot: 6,
    title: "KPMG",
    subtitle: "Digital Consulting Intern, Summer 2026",
    lines: ["Compliance reviews and data center audits."],
    link: { label: "See my experience", href: "/work#experience" },
  },
  {
    id: "kis",
    image: "/stickers/kis.png",
    aspect: 1,
    x: 0.85,
    z: 1.55,
    size: 0.72,
    rot: -10,
    title: "Korea Investment & Securities",
    subtitle: "Research Associate Intern, 2025",
    lines: ["Measured the return on AI adoption."],
    link: { label: "See my experience", href: "/work#experience" },
  },
  {
    id: "labs",
    image: "/stickers/labs.png",
    aspect: 0.786,
    x: -0.2,
    z: 1.55,
    size: 0.9,
    rot: 4,
    title: "Research labs",
    subtitle: "From attacking language models to steering them",
    lines: ["CyLab", "SystemsLab", "ISSLab"],
    link: { label: "See my research", href: "/work#labs" },
  },
  {
    id: "music",
    image: "/stickers/music.png",
    aspect: 1,
    x: -1.12,
    z: 1.62,
    size: 0.6,
    rot: 10,
    title: "Music",
    subtitle: "Piano and violin, for over ten years",
    lines: ["Music is my passion. I especially love jazz."],
    link: { label: "About me", href: "/about" },
  },
  {
    id: "travel",
    image: "/stickers/travel.png",
    aspect: 1,
    x: 1.3,
    z: 1.05,
    size: 0.46,
    rot: 8,
    title: "Travel log",
    subtitle: "I love traveling",
    lines: ["Every country I’ve been to, with photos."],
    link: { label: "Open my travel log", href: "/hobbies#travel" },
  },
  {
    id: "ej",
    image: "/stickers/ej.png",
    aspect: 1,
    x: -0.2,
    z: 0.48,
    size: 0.4,
    rot: 0,
    title: "Ein Jeong",
    subtitle: "AI, security and operations",
    lines: ["Business + CS student at Carnegie Mellon University."],
    link: { label: "About me", href: "/about" },
  },
];

// The storyline: three things I do, each backed by real experience.
export const thread = [
  {
    heading: "Research",
    text: "At Korea University I jailbroke language models and built backdoor attacks. Now at CyLab, I work on drawing out what a model knows and steering how it acts.",
    proof: ["ISS Lab, 2024", "CMU CyLab, now"],
  },
  {
    heading: "Industry",
    text: "At KPMG I audited data centers and checked compliance for a cloud provider. At Korea Investment & Securities I measured whether AI was actually paying off.",
    proof: ["Korea Investment & Securities, 2025", "KPMG, 2026"],
  },
  {
    heading: "Leading teams",
    text: "I ran our AKPsi chapter and helped launch OpenGym with BTG. At Surge AI I’ll run product operations for the data used to train and test AI models.",
    proof: ["BTG and Alpha Kappa Psi", "Surge AI, 2027"],
  },
];

export type Role = {
  when: string;
  title: string;
  org: string;
  orgHref?: string;
  school?: string; // shown small next to a lab's name
  pi?: string; // lab lead
  place: string;
  points: string[];
  link?: { label: string; href: string };
  upcoming?: boolean;
  // postcards that slide out of the At CMU envelopes
  photos?: { src: string; w: number; h: number; alt: string; href?: string }[];
};

export type Group = { id: string; heading: string; blurb: string; roles: Role[] };

export const groups: Group[] = [
  {
    id: "industry",
    heading: "Industry",
    blurb: "Digital consulting, research, and soon AI product operations.",
    roles: [
      {
        when: "From 2027",
        title: "Product Operations Manager",
        org: "Surge AI",
        orgHref: "https://www.surgehq.ai/",
        place: "New York",
        upcoming: true,
        points: ["Joining after graduation."],
      },
      {
        when: "May – Aug 2026",
        title: "Digital Consulting Intern",
        org: "KPMG",
        orgHref: "https://kpmg.com/kr/en/home.html",
        place: "Seoul",
        points: ["Compliance reviews and data center audits for a global cloud provider."],
      },
      {
        when: "Apr – Aug 2025",
        title: "Research Associate Intern",
        org: "Korea Investment & Securities",
        place: "Seoul",
        points: ["Measured the return on AI adoption across business functions."],
      },
    ],
  },
  {
    id: "research",
    heading: "Research",
    blurb: "Three labs, from attacking language models to steering them.",
    roles: [
      {
        when: "Nov 2026 – now",
        title: "Undergraduate Researcher",
        org: "CyLab",
        school: "CMU",
        pi: "Prof. Sarah Scheffler",
        orgHref: "https://www.cylab.cmu.edu/",
        place: "Pittsburgh",
        points: ["Eliciting what language models know.", "Steering how they behave."],
      },
      {
        when: "May – Aug 2025",
        title: "Researcher",
        org: "Computer Systems Lab",
        school: "CMU",
        pi: "Prof. Brian Railing",
        place: "Pittsburgh",
        points: ["Analyzed 170,000+ exam records from 15-213.", "Found where extra study time stops raising scores."],
        link: { label: "Read the report", href: "/computer-systems-research.pdf" },
      },
      {
        when: "May – Sep 2024",
        title: "Security Research Intern",
        org: "Information System Security Lab",
        school: "KU",
        pi: "Prof. Junbeom Hur",
        orgHref: "https://issl.korea.ac.kr/",
        place: "Seoul",
        points: ["Studied jailbreak methods for language models.", "Built backdoor attacks for federated unlearning."],
      },
    ],
  },
  {
    id: "campus",
    heading: "At CMU",
    blurb: "Where I learned to run teams and ship things with other people.",
    roles: [
      {
        when: "Jan 2025 – May 2026",
        title: "Design Chair, Historian, then President of the Omega Psi chapter",
        org: "Alpha Kappa Psi",
        place: "Pittsburgh",
        points: ["Led an 80-member chapter.", "Developed the Fall 2025 recruitment strategy and promotional material."],
        photos: [
          { src: "/campus/akpsi-2.jpg", w: 1400, h: 933, alt: "Alpha Kappa Psi chapter photo" },
          { src: "/campus/akpsi-recruitment.jpg", w: 960, h: 960, alt: "Recruitment calendar I designed for CMU AKPsi", href: "https://www.instagram.com/p/DFIRdFLJAyS/" },
          { src: "/campus/akpsi-1.jpg", w: 1400, h: 933, alt: "Alpha Kappa Psi executive board" },
        ],
      },
      {
        when: "Sep 2023 – May 2024",
        title: "Product Manager",
        org: "Business Technology Group",
        place: "Pittsburgh",
        points: ["Launched OpenGym, live gym occupancy for CMU."],
        photos: [
          { src: "/campus/opengym-1.jpg", w: 800, h: 380, alt: "OpenGym home page", href: "https://cmuopengym.com/" },
          { src: "/campus/opengym-3.jpg", w: 780, h: 1080, alt: "OpenGym on a phone", href: "https://cmuopengym.com/" },
          { src: "/campus/opengym-2.jpg", w: 800, h: 380, alt: "OpenGym in dark mode", href: "https://cmuopengym.com/" },
        ],
      },
      {
        when: "Aug 2023 – Mar 2024",
        title: "Campus Marketing Manager",
        org: "American Marketing Association",
        place: "Pittsburgh",
        points: ["Designed the Spring Carnival 2024 materials."],
        photos: [
          { src: "/campus/ama-carnival.jpg", w: 1440, h: 1440, alt: "Spring Carnival 2024 arcade poster I designed", href: "https://www.instagram.com/p/C3Q6dWsR9Mb/" },
        ],
      },
    ],
  },
];

export type Project = {
  dot?: string; // polka dot colour on the tile
  slug: string;
  name: string;
  what: string;
  context: string;
  body: string;
  built: string;
  visual?: "ring" | "raft" | { src: string; alt: string };
  links?: { label: string; href: string }[];
  tags: string[];
  color: string; // tile colour
};

export const projects: Project[] = [
  {
    slug: "prefixcache",
    tags: ["Systems", "AI infrastructure", "Go"],
    color: "#df653f",
    dot: "#95dada",
    name: "PrefixCache",
    what: "A distributed, fault-tolerant KV-cache store for LLM serving.",
    context: "Team project on LLM serving",
    body:
      "LLM servers keep recomputing the same prompt prefixes. PrefixCache shares those caches across a cluster so a request can fetch one instead. I built the storage layer in Go: consistent hashing, replication, rebalancing and eviction.",
    built: "Go, consistent hashing, replication",
    visual: "ring",
    links: [{ label: "Code", href: "https://github.com/jeongein574/PrefixCache" }],
  },
  {
    slug: "raft",
    tags: ["Systems", "Fault tolerance", "Go"],
    color: "#3a2f2b",
    dot: "#df653f",
    name: "Raft",
    what: "The Raft consensus protocol, implemented from the paper.",
    context: "15-440 Distributed Systems, Fall 2026",
    body:
      "Leader election, log replication and persistence, tested against network partitions, dropped messages and crashed nodes. Most of the work was making it stay correct when everything around it misbehaves.",
    built: "Go",
    visual: "raft",
    links: [{ label: "Code", href: "https://github.com/jeongein574/Raft" }],
  },
  {
    slug: "opengym",
    tags: ["Product", "Operations", "Hardware"],
    color: "#cfd78c",
    dot: "#700143",
    name: "OpenGym",
    what: "Live gym occupancy for CMU students.",
    context: "Business Technology Group, 2023–24, product manager",
    body:
      "Bluetooth scanners count devices in campus gyms so students can see how busy a gym is before walking over. I took it from market research to launch with CMU Athletics and led the engineers building the backend.",
    built: "Bluetooth scanning, C, Java, React",
    visual: { src: "/img/opengym.jpg", alt: "OpenGym web app showing live occupancy for CMU gyms" },
    links: [
      { label: "Live site", href: "https://cmuopengym.com/" },
      { label: "Code", href: "https://github.com/cmubtg/open-gym" },
    ],
  },
  {
    slug: "sippin",
    tags: ["Web", "AI", "Django"],
    color: "#700143",
    dot: "#f9f6bd",
    name: "Sippin",
    what: "A café recommender for Pittsburgh.",
    context: "Team project on a café recommender",
    body:
      "Tell it how you like to work and it picks cafés for you with Gemini. Cafés come from Google Places onto a live map. Check in to see who’s there right now, invite a friend to meet you, and chat in real time. I built the map, check-ins, profiles and the recommendations.",
    built: "Django, Python, Gemini API",
    links: [{ label: "Code", href: "https://github.com/jeongein574/sippin" }],
  },
];

export const about = {
  paragraphs: [
    "I’m a senior at Carnegie Mellon studying Business Administration and Computer Science.",
    "My first taste of security was a summer at Korea University’s security lab, trying to jailbreak language models. It made me curious about how these systems hold up outside the lab, so I went on to audit cloud data centers at KPMG in Seoul.",
    "Now I’m back in research at CyLab, working on how to draw out what a model knows and how to steer it. After I graduate, I’m moving to New York to join Surge AI.",
  ],

  education: {
    school: "Carnegie Mellon University",
    degree: "BS in Business Administration, Computer Science",
    when: "2023 – 2027",
  },
  tools: [
    { group: "Technical", items: "C/C++, Python, JavaScript/TypeScript, SML, HTML, CSS, SQL, R Studio, Tableau, Figma" },
    { group: "Languages", items: "English (Native), Korean (Native), Spanish (Intermediate)" },
  ],
  hobbies: ["Design", "Art", "Guitar", "Piano", "Violin", "Digital photography", "Cooking", "Drinking tea", "Travelling", "Listening to jazz", "Swimming", "Tennis"],
  // Where I've lived, in order.
  places: [
    { place: "Seoul", country: "South Korea", iso: "410", lat: 37.57, lon: 126.98, from: 2005, to: 2017, note: "" },
    { place: "Wassenaar", country: "Netherlands", iso: "528", lat: 52.14, lon: 4.4, from: 2017, to: 2021, note: "British School in the Netherlands" },
    { place: "Jeju", country: "South Korea", iso: "410", lat: 33.5, lon: 126.53, from: 2021, to: 2023, note: "North London Collegiate School Jeju" },
    { place: "Pittsburgh", country: "United States", iso: "840", lat: 40.44, lon: -79.99, from: 2023, to: 2027, note: "Carnegie Mellon" },
    { place: "New York", country: "United States", iso: "840", lat: 40.71, lon: -74.0, from: 2027, to: null, note: "" },
  ] as { place: string; country: string; iso: string; lat: number; lon: number; from: number; to: number | null; note: string }[],

};
