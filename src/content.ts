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
  description:
    "Ein Jeong works where AI, security and operations meet. Incoming Product Operations Manager at Surge AI; researching LLM elicitation and steering at CMU CyLab.",
};

export const intro = {
  statement: "I work where AI, security and operations meet.",
  detail:
    "I study how language models leak and misbehave, and how the teams behind them keep that in check. Senior at Carnegie Mellon in Business Administration and Computer Science, graduating May 2027.",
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
    subtitle: "B.S. Business Administration + Computer Science, May 2027",
    lines: [
      "Alpha Kappa Psi: President, earlier Class President and Historian",
      "Business Technology Group: Technical Product Manager (OpenGym)",
      "American Marketing Association: Campus Marketing Manager",
    ],
    link: { label: "See my CMU activities", href: "/#campus" },
  },
  {
    id: "kpmg",
    image: "/stickers/kpmg.png",
    aspect: 0.625,
    x: 0.55,
    z: 0.55,
    size: 1.05,
    rot: 6,
    title: "Samjong KPMG",
    subtitle: "Cyber Security Consulting Intern, Seoul, Summer 2026",
    lines: [
      "K-ISMS-P compliance reviews and data center audits for a global cloud service provider.",
      "Client deliverables on control gaps and remediation.",
    ],
    link: { label: "See my experience", href: "/#experience" },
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
    subtitle: "Quantitative Research Analyst, Seoul, Apr – Jun 2025",
    lines: [
      "Estimated cost and time savings of AI adoption by use case.",
      "Modeled department-level ROI of AI applications.",
      "Presented Korean real estate trends and 2025–26 asset forecasts.",
    ],
    link: { label: "See my experience", href: "/#experience" },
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
    lines: [
      "CMU CyLab: LLM elicitation and steering, Dec 2026 – now",
      "Prof. Brian Railing’s 15-213 lab: exam data research, 2025",
      "ISS Lab, Korea University: LLM jailbreaks and backdoors, 2024",
    ],
    link: { label: "See my research", href: "/#labs" },
  },
  {
    id: "jazz",
    image: "/stickers/jazz.png",
    aspect: 0.75,
    x: -1.12,
    z: 1.62,
    size: 0.62,
    rot: 12,
    title: "Jazz piano",
    subtitle: "Off the clock",
    lines: ["I play jazz piano and violin, and also play tennis, swim and take photos."],
    link: { label: "My hobbies", href: "/hobbies#music" },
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
    lines: ["A map of every country I’ve been to. Hover over a pin to see the photos I took there."],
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
    lines: ["Joining Surge AI in New York as a Product Operations Manager after graduation."],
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
        points: [
          "Joining full time after graduation. Surge AI provides the human data used to train and evaluate AI models.",
        ],
      },
      {
        when: "Summer 2026",
        title: "Cyber Security Consulting Intern",
        org: "Samjong KPMG",
        orgHref: "https://kpmg.com/kr/en/home.html",
        place: "Seoul",
        points: [
          "Ran K-ISMS-P compliance reviews and data center audits for a global cloud service provider.",
          "Wrote client deliverables summarizing control gaps and remediation steps.",
        ],
      },
      {
        when: "Apr – Jun 2025",
        title: "Quantitative Research Analyst",
        org: "Korea Investment & Securities",
        place: "Seoul",
        points: [
          "Estimated cost and time savings of AI adoption by use case from global survey data.",
          "Modeled department-level ROI to compare the business value of AI applications.",
          "Researched and presented Korean real estate trends and 2025–26 asset forecasts.",
        ],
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
        title: "Undergraduate Researcher, LLM elicitation and steering",
        org: "CMU CyLab",
        orgHref: "https://www.cylab.cmu.edu/",
        place: "Pittsburgh",
        points: [
          "Research on eliciting information from large language models and steering their behavior, in Prof. Sarah Scheffler’s group.",
        ],
      },
      {
        when: "May – Jun 2025",
        title: "Computer Systems Data Researcher",
        org: "Prof. Brian Railing’s 15-213 lab, CMU",
        place: "Pittsburgh",
        points: [
          "Analyzed 170,000+ online exam records (2016–2019) from 15-213 in R.",
          "Found nonlinear score–time patterns by difficulty and ability tier; used Welch’s t-test and Cohen’s d to set a view-time threshold for meaningful interaction.",
        ],
        link: { label: "Read the report (PDF)", href: "/computer-systems-research.pdf" },
      },
      {
        when: "May – Sep 2024",
        title: "Security Research Intern",
        org: "Information System Security Lab, Korea University",
        orgHref: "https://issl.korea.ac.kr/",
        place: "Seoul",
        points: [
          "Reviewed and presented papers on LLM jailbreak methods in lab seminars.",
          "Wrote backdoor-attack code using malicious unlearning for a federated unlearning project.",
          "Started a framework to categorize jailbreak prompts and generate a universal prompt.",
        ],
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
        title: "President, earlier Class President and Historian",
        org: "Alpha Kappa Psi",
        place: "Pittsburgh",
        points: [
          "Led the chapter as president.",
          "Raised $2,600 in two weeks by building the budget, running campus outreach and coordinating a 19-person team.",
          "Led marketing committee discussions on recruitment strategy and promotional materials.",
        ],
      },
      {
        when: "Aug 2023 – May 2024",
        title: "Technical Product Manager, earlier Product Studio Analyst",
        org: "Business Technology Group",
        place: "Pittsburgh",
        points: [
          "Launched OpenGym, which uses Bluetooth scanners to show live gym occupancy; worked with CMU Athletics and ran the market research.",
          "Led engineers and analysts building the scan-logging backend in C and Java.",
        ],
      },
      {
        when: "Aug 2023 – Mar 2024",
        title: "Campus Marketing Manager",
        org: "American Marketing Association",
        place: "Pittsburgh",
        points: [
          "Planned social media strategy and outreach materials for Spring Carnival.",
          "Presented a SWOT analysis and recommendations to the carnival committee.",
        ],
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
    context: "15-440 Distributed Systems, Fall 2026, with Eugene Hwang",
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
    "I grew up in South Korea and have studied in several countries, which is part of why I like translating between the people who build systems and the people who decide what to do about them.",
    "I came to security through research: jailbreaks and backdoors at Korea University’s security lab, then compliance and audits at KPMG, where the question was always what a technical gap means for the client. Now I’m studying how to elicit and steer language models at CyLab, and next I’ll be running product operations at Surge AI.",
    "Off the clock I play tennis, swim, take photos, and play jazz piano and violin.",
  ],
  education: {
    school: "Carnegie Mellon University",
    degree: "B.S. Business Administration, additional major in Computer Science",
    when: "2023 – May 2027",
    courses:
      "Distributed Systems, Software Foundations of Security and Privacy, Algorithm Design and Analysis, Computer Systems, Parallel Algorithms, Artificial Intelligence",
  },
  honors: [{ name: "Third place, CMU Business Hackathon", note: "Financial models and strategy for B+ Impact Fund." }],
  tools: [
    { group: "Security and AI", items: "LLM jailbreak, backdoor and elicitation research; compliance audits (K-ISMS-P)" },
    { group: "Code and data", items: "Go, Python, C, SQL, R, Django, React" },
    { group: "Languages", items: "English, Korean, Spanish (intermediate)" },
  ],
};
