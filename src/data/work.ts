// Work history for the homepage, newest first. Logos live in public/logos.

export interface Job {
  company: string;
  /** Company website. */
  href?: string;
  /** Path under public/, e.g. "/logos/ijf.png". Square marks work best. */
  logo: string;
  role: string;
  /** What the work involved, shown as small chips. */
  tags: string[];
}

export const work: Job[] = [
  {
    company: "Investigative Journalism Foundation (IJF)",
    href: "https://theijf.org",
    logo: "/logos/ijf.png",
    role: "Software Engineer Intern",
    tags: ["web scraping", "anti-bot bypass", "data pipelines", "CI/CD", "frontend"],
  },
  {
    company: "OPTrust",
    href: "https://www.optrust.com",
    logo: "/logos/optrust.svg",
    role: "Software Developer Co-op",
    tags: ["AI agents", "REST API", "document processing", "testing"],
  },
  {
    company: "OPTrust",
    href: "https://www.optrust.com",
    logo: "/logos/optrust.svg",
    role: "Systems Automation Engineer Co-op",
    tags: ["machine learning", "automation", "internal tools", "device deployment"],
  },
];
