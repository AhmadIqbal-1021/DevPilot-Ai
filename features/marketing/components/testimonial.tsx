import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

export function Testimonial() {
  return (
    <Section divider>
      <Container>
        <figure className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <blockquote className="text-balance text-[clamp(1.375rem,3vw,2rem)] font-medium leading-snug tracking-tight text-[var(--color-text-primary)] font-[family-name:var(--font-display)]">
            &ldquo;We used to lose a full day onboarding an engineer onto an
            unfamiliar service. DevPilot turned that into a fifteen-minute
            read before their first standup.&rdquo;
          </blockquote>
          <figcaption className="flex flex-col items-center gap-1">
            <span className="text-sm font-medium text-[var(--color-text-primary)]">Maya Okafor</span>
            <span className="text-sm text-[var(--color-text-muted)]">
              Staff Engineer, illustrative early-access customer
            </span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}
