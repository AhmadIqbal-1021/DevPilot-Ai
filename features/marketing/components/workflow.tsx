import { Section, SectionHeader } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const steps = [
  {
    number: "01",
    title: "Connect a repository",
    description: "Paste any public GitHub URL or search the index — no setup, no config files.",
  },
  {
    number: "02",
    title: "DevPilot reads the code",
    description: "We parse the repo structure, dependencies, and commit history to build a real picture of the project.",
  },
  {
    number: "03",
    title: "Get a workspace, not a report",
    description: "Bookmark it, document it, share it with your team, and track it over time from one dashboard.",
  },
] as const;

export function Workflow() {
  return (
    <Section id="workflow" divider>
      <Container>
        <SectionHeader
          eyebrow="Workflow"
          title="From repo link to full context in three steps"
          description="No integrations to configure on day one — point DevPilot at a repository and it does the reading for you."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col gap-3">
              <span className="font-[family-name:var(--font-mono)] text-sm text-[var(--color-accent)]">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{step.description}</p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-[-1.5rem] top-1.5 hidden h-px w-12 bg-gradient-to-r from-[var(--color-border-strong)] to-transparent sm:block"
                />
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
