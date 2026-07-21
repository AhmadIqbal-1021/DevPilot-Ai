export const siteConfig = {
  name: "DevPilot AI",
  tagline: "The developer workspace that reads your repos so you don't have to.",
  description:
    "DevPilot AI discovers, analyzes, and documents your GitHub repositories automatically — so your team spends time shipping, not spelunking.",
  url: "https://devpilot.ai",
  ogImage: "/og/devpilot-og.png",
  githubRepo: "https://github.com/your-username/devpilot-ai",
  links: {
    twitter: "https://twitter.com/devpilotai",
    linkedin: "https://linkedin.com/company/devpilotai",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
};

/** Marketing nav — in-page anchors plus the one real route shipped so far. */
export const navLinks: NavLink[] = [
  { label: "Product", href: "#product" },
  { label: "Workflow", href: "#workflow" },
  { label: "Explore repos", href: "/repos" },
  { label: "Pricing", href: "#pricing" },
];
