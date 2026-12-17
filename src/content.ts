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
  description:
    "Ein Jeong studies Business and Computer Science at Carnegie Mellon and works on AI security: how language-model systems fail, and what that failure costs the organizations that run them.",
};

export const intro = {
  statement:
    "I study how AI systems break, and what it costs a business when they do.",
  detail:
    "Senior at Carnegie Mellon, majoring in Business Administration with an additional major in Computer Science. Graduating May 2027.",
  now: "Right now I’m doing LLM security research at CMU CyLab and looking for full-time security roles starting in 2027.",
};

export type Role = {
  when: string;
  title: string;
  org: string;
  orgHref?: string;
  place: string;
  points: string[];
  link?: { label: string; href: string };
};

export const work: Role[] = [
  {
    when: "Dec 2026 – now",
    title: "Undergraduate Researcher",
    org: "CMU CyLab",
    orgHref: "https://www.cylab.cmu.edu/",
    place: "Pittsburgh",
    points: [
      "Research project on eliciting behavior from large language models, in Prof. Sarah Scheffler’s group.",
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
  {
    when: "May – Jun 2025",
    title: "Computer Systems Data Researcher",
    org: "CMU School of Computer Science",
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
    org: "Korea University, Information System Security Lab",
    orgHref: "https://issl.korea.ac.kr/",
    place: "Seoul",
    points: [
      "Reviewed and presented papers on LLM jailbreak methods in lab seminars.",
      "Wrote backdoor-attack code using malicious unlearning for a federated unlearning project.",
      "Started a framework to categorize jailbreak prompts and generate a universal prompt.",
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
};

export const projects: Project[] = [
  {
    slug: "prefixcache",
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
    name: "Raft",
    what: "The Raft consensus protocol, implemented from the paper.",
    context: "15-440 Distributed Systems, Fall 2026",
    body:
      "Leader election, log replication and persistence, tested against network partitions, dropped messages and crashed nodes. Most of the work was making it stay correct when everything around it misbehaves.",
    built: "Go",
    visual: "raft",
  },
  {
    slug: "sippin",
    name: "Sippin",
    what: "A web app for finding cafés around Pittsburgh.",
    context: "Team project with Irine and Qian",
    body:
      "I own the map and navigation, check-ins, user profiles, and café recommendations generated with Gemini Flash.",
    built: "Django, Python, Gemini API",
  },
  {
    slug: "opengym",
    name: "OpenGym",
    what: "Live gym occupancy for CMU students.",
    context: "Business Technology Group, 2023–24, technical product manager",
    body:
      "Bluetooth scanners count devices in campus gyms so students can see how busy a gym is before walking over. I worked with CMU Athletics on rollout, ran the market research, and led the engineers building the scan-logging backend.",
    built: "Bluetooth scanning, C, Java, React",
    visual: { src: "/img/opengym.jpg", alt: "OpenGym web app showing live occupancy for CMU gyms" },
    links: [
      { label: "Live site", href: "https://cmuopengym.com/" },
      { label: "Code", href: "https://github.com/cmubtg/open-gym" },
    ],
  },
  {
    slug: "pomoplanner",
    name: "Pomoplanner",
    what: "A study planner with a Pomodoro timer.",
    context: "Personal project",
    body:
      "Builds a study schedule from your goals and orders tasks by importance, either by hand or with a backtracking scheduler. Includes a study-hours report and a leaderboard.",
    built: "Python",
    visual: { src: "/img/pomoplanner.jpg", alt: "Pomoplanner timer and schedule screen" },
    links: [
      { label: "Demo video", href: "https://www.youtube.com/watch?v=JWPjaXTCYXY" },
      { label: "Code", href: "https://github.com/jeongein574/Pomoplanner" },
    ],
  },
];

export const about = {
  paragraphs: [
    "I grew up in South Korea and have studied in several countries. That’s part of why I like translating between people who build systems and people who decide what to do about them.",
    "I came to security through research: first jailbreaks and backdoors at Korea University’s security lab, then compliance and audit work at KPMG, where the question was always what a technical gap means for the client. Now I’m back on the research side at CyLab, working on language models.",
    "Off the clock I play tennis, swim, take photos, and play jazz piano and violin.",
  ],
  education: {
    school: "Carnegie Mellon University",
    degree: "B.S. Business Administration, additional major in Computer Science",
    when: "2023 – May 2027",
    courses:
      "Distributed Systems, Algorithm Design and Analysis, Software Foundations of Security and Privacy, Computer Systems, Parallel Algorithms, Artificial Intelligence",
  },
  leadership: [
    { role: "President", org: "Alpha Kappa Psi, CMU", note: "Earlier Class President and Historian; raised $2,600 in two weeks with a 19-person team." },
    { role: "Technical Product Manager", org: "Business Technology Group", note: "Led OpenGym from research to launch." },
    { role: "Third place", org: "CMU Business Hackathon", note: "Financial models and strategy for B+ Impact Fund." },
  ],
  tools: [
    { group: "Security", items: "LLM jailbreak and backdoor research, compliance audits (K-ISMS-P)" },
    { group: "Code", items: "Go, Python, C, SQL, R, Django, React" },
    { group: "Languages", items: "English, Korean, Spanish (intermediate)" },
  ],
};
