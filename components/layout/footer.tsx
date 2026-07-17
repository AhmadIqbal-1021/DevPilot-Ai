import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";
import { Logo } from "./logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Repository Explorer", href: "#product" },
      { label: "AI Summaries", href: "#workflow" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#changelog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "GitHub", href: siteConfig.githubRepo },
      { label: "Status", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.githubRepo}
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.twitter}
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-[var(--color-text-primary)]">{group.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[var(--color-text-muted)]">
            <a href="#" className="hover:text-[var(--color-text-primary)]">
              Privacy
            </a>
            <a href="#" className="hover:text-[var(--color-text-primary)]">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
