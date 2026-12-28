// ─────────────────────────────────────────────────────────────
//  Everything you'd change to make this site YOURS lives here.
//  Edit this file, not the markup.
// ─────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialItem {
  label: string;
  href: string;
}

/** Shared profile / feed URLs — referenced by `site` and the footer social list. */
export const links = {
  github: "https://github.com/gurkiratz",
  linkedin: "https://www.linkedin.com/in/gurkiratz/",
  bluesky: "https://bsky.app/profile/gurkirat.bsky.social",
  x: "https://x.com/theGurSingh",
  email: "mailto:gurkirat.singh@humber.ca",
  resume:
    "https://gurkiratz.github.io/resume-manager/resumes/Resume_Gurkirat_Singh.pdf",
  rss: "/rss.xml",
} as const;

export const site = {
  /** Shown big at the top + used in the <title> tag. */
  name: "Gurkirat Singh",

  /** Photo beside your name, shown in a circle. `position` picks the part of
      the photo to centre on (CSS object-position). public/me.jpg is shown if
      it fails to load. */
  photo: {
    src: "https://im.vsco.co/aws-us-west-2/132404/276061937/69dfb3ed07c3bb9d001dfc4a/vsco_041526.jpg?w=384",
    position: "50% 50%",
  },

  /** Underline colours for links; each link picks one at random. */
  linkColors: ["#24d05a", "#eb4888", "#10a2f5", "#e9bc3f"],

  /** What you do. Goes in the homepage <title> and the structured data
      search engines read, so it's what "gurkirat software engineer" matches. */
  role: "Software Engineer",

  /** The little line under your name. */
  // tagline: 'developer · linux · neovim · writing things down',
  // tagline: "Master of pushing .DS_Store",
  tagline: "",

  /** Shown in the footer clock: "3:00pm in Toronto, Canada". */
  location: "Toronto, Canada",

  /** IANA timezone for the live footer clock. */
  timezone: "America/Toronto",

  /** The prompt glyph before your name. Try '~', '$', '>', '*'. */
  prompt: "",

  /** Section heading marker (before "now" etc). Empty = no marker (quietest).
      Try '##', '❯', '//', '::' if you want the terminal flavor back. */
  marker: "",

  /** Your canonical URL. Keep in sync with `site` in astro.config.mjs. */
  url: "https://www.gurkiratsingh.xyz",

  /** Default meta description for pages that don't set their own. */
  description:
    "Gurkirat Singh is a software engineer in Toronto, working at The IJF and studying computer science at Humber Polytechnic. Writing about code, projects, photos and music.",

  /** Older sites of mine. Listed as `sameAs` in the structured data so
      Google treats them as the same person as this site. */
  previousSites: ["https://gurkiratz.github.io/", "https://gurkiratz.co/"],

  /** Top navigation. Add /projects, /uses, etc. as you build them (v2). */
  nav: [
    { label: "Home", href: "/" },
    // { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "Photography", href: "/photography" },
    // {
    //   label: "Resume",
    //   href: "https://gurkiratz.github.io/resume-manager/resumes/Resume_Gurkirat_Singh.pdf",
    // },
    { label: "Misc", href: "/misc" },
  ] satisfies NavItem[],

  // Social media links
  ...links,

  /** Footer links. */
  social: [
    { label: "RSS", href: links.rss },
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "Email", href: links.email },
    { label: "Resume", href: links.resume },
  ] satisfies SocialItem[],
};
