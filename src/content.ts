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
    "Ein Jeong works where AI, security and operations meet. Incoming Product Operations Manager at Surge AI; researching LLM elicitation and steering at CMU CyLab.",
};

export const intro = {
  statement: "I work where AI, security and operations meet.",
  detail:
    "I study how language models leak and misbehave, and how the teams behind them keep that in check. Senior at Carnegie Mellon in Business Administration and Computer Science, graduating in 2027.",
  now: "Joining Surge AI in New York as a Product Operations Manager after graduation. Until then, researching LLM elicitation and steering at CMU CyLab.",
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
    size: 0.95,
    rot: -8,
    title: "Carnegie Mellon University",
    subtitle: "BS in Business Administration, Computer Science, 2023 – 2027",
    lines: ["Alpha Kappa Psi, President", "Business Technology Group", "American Marketing Association"],
    link: { label: "See my CMU activities", href: "/work#campus" },
  },
  {
    id: "kpmg",
    image: "/stickers/kpmg.png",
    aspect: 0.625,
    x: 0.55,
    z: 0.55,
    size: 1.05,
    rot: 6,
    title: "KPMG",
    subtitle: "Cyber Security Consulting Intern, Summer 2026",
    lines: ["Compliance reviews and data center audits."],
    link: { label: "See my experience", href: "/work#experience" },
  },
  {
    id: "kis",
    image: "/stickers/kis.png",
    aspect: 0.5625,
    x: 0.85,
    z: 1.55,
    size: 1.0,
    rot: -10,
    title: "Korea Investment & Securities",
    subtitle: "Quantitative Research Analyst, 2025",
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
    lines: ["CyLab, CMU", "Computer Systems Lab, CMU", "Information System Security Lab, KU"],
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
    title: "Piano + violin",
    subtitle: "Playing both for over ten years",
    lines: ["I also listen to a lot of jazz."],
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
    heading: "Find where AI breaks",
    text: "Security research on large language models: jailbreaks and backdoors at Korea University, elicitation and steering at CyLab.",
    proof: ["ISS Lab, 2024", "CMU CyLab, now"],
  },
  {
    heading: "Turn risk into decisions",
    text: "Translating technical findings into what an organization should do: compliance audits at KPMG, AI adoption ROI at Korea Investment & Securities.",
    proof: ["Korea Investment & Securities, 2025", "KPMG, 2026"],
  },
  {
    heading: "Run the operation",
    text: "Making the work itself run well: leading product and teams on campus, and next, product operations for the human data that trains and evaluates AI models.",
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
};

export type Group = { id: string; heading: string; blurb: string; roles: Role[] };

export const groups: Group[] = [
  {
    id: "industry",
    heading: "Industry",
    blurb: "Security consulting, quantitative research, and soon AI product operations.",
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
        when: "Summer 2026",
        title: "Cyber Security Consulting Intern",
        org: "KPMG",
        orgHref: "https://kpmg.com/kr/en/home.html",
        place: "Seoul",
        points: ["Compliance reviews and data center audits for a global cloud provider."],
      },
      {
        when: "Apr – Jun 2025",
        title: "Quantitative Research Analyst",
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
        when: "Dec 2026 – now",
        title: "Undergraduate Researcher",
        org: "CyLab",
        school: "CMU",
        pi: "Prof. Sarah Scheffler",
        orgHref: "https://www.cylab.cmu.edu/",
        place: "Pittsburgh",
        points: ["Eliciting what language models know.", "Steering how they behave."],
      },
      {
        when: "May – Jun 2025",
        title: "Data Researcher",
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
        when: "2024 – 2026",
        title: "President",
        org: "Alpha Kappa Psi",
        place: "Pittsburgh",
        points: ["Led an 80-member chapter.", "Developed the Fall 2025 recruitment strategy and promotional material."],
      },
      {
        when: "2023 – 2024",
        title: "Technical Product Manager",
        org: "Business Technology Group",
        place: "Pittsburgh",
        points: ["Launched OpenGym, live gym occupancy for CMU."],
      },
      {
        when: "2023 – 2024",
        title: "Campus Marketing Manager",
        org: "American Marketing Association",
        place: "Pittsburgh",
        points: ["Marketing for Spring Carnival."],
      },
    ],
  },
];

export type Project = {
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
    color: "#ff3b1f",
    name: "PrefixCache",
    what: "A distributed, fault-tolerant KV-cache store for LLM serving.",
    context: "15-440 Distributed Systems, Fall 2026",
    body:
      "LLM servers recompute the same prompt prefixes over and over. PrefixCache stores those attention caches across a cluster so a request can fetch one instead of recomputing it. I built the storage layer in Go: a consistent hash ring, replication, rebalancing when nodes join or leave, eviction, and a fetch-or-recompute path. It sits behind my partner’s prefix-affinity router, which sends requests with shared prefixes to the same server.",
    built: "Go, consistent hashing, replication",
    visual: "ring",
  },
  {
    slug: "raft",
    tags: ["Systems", "Fault tolerance", "Go"],
    color: "#000000",
    name: "Raft",
    what: "The Raft consensus protocol, implemented from the paper.",
    context: "15-440 Distributed Systems, Fall 2026",
    body:
      "Leader election, log replication and persistence, tested against network partitions, dropped messages and crashed nodes. Most of the work was making it stay correct when everything around it misbehaves.",
    built: "Go",
    visual: "raft",
  },
  {
    slug: "opengym",
    tags: ["Product", "Operations", "Hardware"],
    color: "#1f5a2e",
    name: "OpenGym",
    what: "Live gym occupancy for CMU students.",
    context: "Business Technology Group, 2023–24, technical product manager",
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
    color: "#2340ff",
    name: "Sippin",
    what: "A web app for finding cafés around Pittsburgh.",
    context: "Team project with Irine and Qian",
    body:
      "I own the map and navigation, check-ins, user profiles, and café recommendations generated with Gemini Flash.",
    built: "Django, Python, Gemini API",
  },
];

export const about = {
  paragraphs: [
    "I’m a senior at Carnegie Mellon studying Business Administration and Computer Science.",
    "I got into security through research, jailbreaking language models at Korea University, then audited cloud infrastructure at KPMG. Now I study how to elicit and steer language models at CyLab, and after graduation I’m joining Surge AI in New York.",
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
