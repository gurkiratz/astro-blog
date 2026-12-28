// Hand-picked projects for the /work list (and the homepage). Order here is the order
// on the page — this list is curated, not sorted.

export interface ShowcaseLink {
  label: string;
  href: string;
}

export interface ShowcaseProject {
  /** Used for the dialog id and the #hash in the address bar. */
  slug: string;
  name: string;
  /**
   * Coloured pills, e.g. ["Hackathon", "Winner"]. The colour comes from what
   * kind of tag it is — see TAG_KINDS below.
   */
  tags?: string[];
  /** "YYYY" or "YYYY-MM". A month adds the month name before the year. */
  date?: string;
  /**
   * "selected" is paid, client and long-running work: it leads /work and is
   * what the homepage shows. "side" is hackathons, competitions and experiments.
   */
  group: "selected" | "side";
  /** One or two lines shown on the card. */
  description: string;
  /**
   * The longer story shown when the card is opened — one string per
   * paragraph. Falls back to `description` when left out.
   */
  body?: string[];
  /**
   * Shown at the top of the opened card; leave out for none.
   * Image, GIF or video. Either a path under public/ (e.g. "/projects/x.png")
   * or a full URL. Videos (.mp4/.webm/.mov) autoplay muted and loop.
   */
  media?: string;
  /** Alt text for images; also the accessible label for videos. */
  alt?: string;
  /** Still frame shown before a video loads. */
  poster?: string;
  /** Shown in the opened card — a case study, the live site, the source. */
  links?: ShowcaseLink[];
}

/**
 * Every tag is one of a few kinds, and each kind has one colour, so the
 * colours mean something:
 *
 *   work     blue    paid work — my job, or a client
 *   personal green   built for myself
 *   event    pink    made at a hackathon or competition
 *   award    yellow  it won something — followed by a ★
 *   handmade purple  written by hand while learning — marked with a ✦
 *   topic    clay    what it's about (AI, Music, Web…) — the default
 *
 * A tag that isn't listed here is treated as a topic.
 */
export type TagKind = "work" | "personal" | "event" | "award" | "handmade" | "topic";

const TAG_KINDS: Record<string, TagKind> = {
  Work: "work",
  Client: "work",
  Personal: "personal",
  Hackathon: "event",
  Competition: "event",
  Winner: "award",
  "Gold medal": "award",
  Handmade: "handmade",
};

const KIND_TONES: Record<TagKind, string> = {
  work: "blue",
  personal: "green",
  event: "pink",
  award: "yellow",
  handmade: "special",
  topic: "clay",
};

export function tagKind(tag: string): TagKind {
  return TAG_KINDS[tag] ?? "topic";
}

/** The pill colour class suffix for a tag, e.g. "blue" → `.pill-blue`. */
export function tagTone(tag: string): string {
  return KIND_TONES[tagKind(tag)];
}

export const showcase: ShowcaseProject[] = [
  {
    slug: "ontario-procurement",
    group: "selected",
    name: "Ontario Procurement Pipeline",
    tags: ["Work", "Data"],
    date: "2026-11",
    description:
      "Ten years of Ontario tenders and awards, crawled into the IJF's public procurement database.",
    body: [
      "At the Investigative Journalism Foundation we collect public procurement data: who the government buys from, what it buys, and for how much. Ontario was the largest province we didn't cover, and it has no open data for tenders, only a portal of HTML pages.",
      "I built the Ontario source on my own: a crawler that stays inside the portal's rate limit, a parser for ten page formats going back to 2014, and an LLM step for the messy free-text cells whose answers are checked against the source before they're kept.",
      "It's live now: 10,726 tenders and 7,062 awards, updated every day.",
    ],
    media: "/projects/ontario-procurement.png",
    alt: "Ontario spending in the IJF procurement database, next to a single tender record",
    links: [
      { label: "Case study", href: "/writing/ontario-procurement-project" },
      { label: "Live", href: "https://theijf.org/procurement" },
    ],
  },
  {
    slug: "human-on-the-podium",
    group: "side",
    name: "Human on the Podium",
    tags: ["Hackathon", "AI"],
    date: "2026",
    description:
      "How much of a political speech did a machine write? A live AI-speech detector built at Hack the North.",
    body: [
      "Politicians can use AI to write speeches, and nobody has to say so. We wanted a tool that tells you roughly how much of a text a machine wrote, as a number like \"28% AI\" instead of a flat human-or-AI label.",
      "Speak into the mic and it transcribes you, then colours each sentence by how AI it reads. A teammate wired up the Hack the North badge so it flashes red when a section is mostly AI. You can also paste a YouTube or CPAC link and score a minute of audio.",
      "We didn't win, but watching the badge flash red while someone read out a speech got a bigger reaction than any screen could.",
    ],
    media: "/projects/human-on-the-podium-cover.jpg",
    alt: "The Live detector colouring each sentence of a transcript by how AI it reads",
    links: [
      { label: "Case study", href: "/human-on-the-podium" },
      { label: "Live", href: "https://human-on-the-podium.vercel.app/" },
      { label: "Source", href: "https://github.com/gurkiratz/human-on-the-podium" },
    ],
  },
  {
    slug: "global-sikhs",
    group: "selected",
    name: "Global Sikhs NGO",
    tags: ["Client", "Web"],
    date: "2026",
    description: "A full redesign of the Global Sikhs website.",
    body: [
      "Global Sikhs is a relief NGO. I redesigned their website from the ground up: the stories from their relief work, a page for every project they're running, volunteer sign-up and a simpler way to donate.",
    ],
    media: "/projects/global-sikhs.png",
    alt: "Global Sikhs volunteers on a raft during flood relief, on the redesigned homepage",
    links: [{ label: "Website", href: "https://theglobalsikhs.org" }],
  },
  {
    slug: "skills-ontario",
    group: "side",
    name: "Skills Ontario",
    tags: ["Competition", "Gold medal"],
    date: "2026-05",
    description:
      "Gold medal in the Coding track at Skills Ontario 2026, competing against 20 colleges.",
    body: [
      "Not a project, but one I'm proud of. I represented Humber Polytechnic in the Coding track at the Skills Ontario Competition in 2026 and came home with the gold medal, competing against students from 20 colleges.",
    ],
    media: "/projects/skills-ontario.png",
    alt: "Wearing the Skills Ontario 2026 gold medal, next to the Coding results board",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/posts/gurkiratz_soc2026-oco2026-humberfast-ugcPost-7458635966560448512-0Z0Q",
      },
      {
        label: "Humber news",
        href: "https://humber.ca/today/news/humber-students-shine-bright-skills-ontario-15-medals",
      },
    ],
  },
  {
    slug: "kirtan-sewa-player",
    group: "selected",
    name: "Kirtan Sewa Player",
    tags: ["Personal", "Music"],
    date: "2026",
    description:
      "A music player for the kirtan recordings archived on kirtansewa.net.",
    body: [
      "kirtansewa.net holds a huge archive of kirtan recordings, but listening there means clicking through file listings. I built a player on top of it: browse more than 200 raagis, search tracks and artists, and keep a library of the ones you come back to.",
    ],
    media: "/projects/kirtan-sewa-player.jpg",
    alt: "Kirtan Sewa Player showing a grid of raagis",
    links: [{ label: "Live", href: "https://kirtansewa-player.vercel.app/" }],
  },
  {
    slug: "crowdfund",
    group: "side",
    name: "Crowdfund",
    tags: ["Hackathon", "Winner"],
    date: "2024",
    description:
      "A decentralized crowdfunding platform on Starknet, built solo at Hack Western 11.",
    body: [
      "Start a campaign, fund someone else's, and let smart contracts on Starknet hold the money instead of a middleman. I built it solo over the weekend at Hack Western 11, and it placed 4th in the Starknet track.",
    ],
    media: "/projects/crowdfund.jpg",
    alt: "Crowdfund homepage: decentralized crowdfunding powered by Starknet",
    links: [
      { label: "Live", href: "https://crowdfund-hackwestern.vercel.app/" },
      { label: "Source", href: "https://github.com/gurkiratz/crowdfund-hackwestern" },
      {
        label: "Blog",
        href: "https://v2.gurkiratsingh.xyz/posts/how-i-built-a-crowdfunding-platform-solo-at-hackwestern",
      },
    ],
  },
  {
    slug: "6ix-city-immigration",
    group: "selected",
    name: "6ix City Immigration",
    tags: ["Client", "Web"],
    date: "2024",
    description: "A website for a Toronto immigration consultancy, made in Next.js.",
    body: [
      "A marketing site for 6ix City Immigration Inc., a licensed immigration consultancy: what they do, client testimonials, and a quick way to book a free call. Built with Next.js.",
    ],
    media: "/projects/6ix-city-immigration.jpg",
    alt: "6ix City Immigration homepage",
    links: [{ label: "Website", href: "https://www.6ixcityimmigration.ca/" }],
  },
  {
    slug: "repo360",
    group: "side",
    name: "Repo360",
    tags: ["Hackathon", "AI"],
    date: "2025",
    description:
      "An AI-powered repository analyzer that turns an overwhelming codebase into clear insights.",
    links: [
      { label: "Live", href: "https://repo360.vercel.app/" },
      { label: "Demo", href: "https://youtu.be/LAD-kBDGYUk" },
      { label: "Source", href: "https://github.com/gurkiratz/Repo360" },
    ],
  },
  {
    slug: "ios-world-clock",
    group: "side",
    name: "iOS World Clock",
    tags: ["Handmade"],
    date: "2023",
    description:
      "A world clock inspired by the iOS Clock app. I made this one while I was learning web development.",
    links: [
      { label: "Live", href: "https://gurkiratz.github.io/ios-world-clock/" },
      { label: "Source", href: "https://github.com/gurkiratz/ios-world-clock" },
    ],
  },
];

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?|#|$)/i;

export function isVideo(src?: string): boolean {
  return !!src && VIDEO_EXT.test(src);
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-05" → { month: "May", year: "2026" }; "2026" → { year: "2026" }. */
export function splitDate(date: string): { month?: string; year: string } {
  const [year, m] = date.split("-");
  const month = m ? MONTHS[Number(m) - 1] : undefined;
  return { month, year };
}
