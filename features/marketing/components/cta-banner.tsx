import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function CtaBanner() {
  return (
    <Section id="pricing">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-6 py-16 text-center sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]/25 blur-[100px]"
          />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-xl text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)] font-[family-name:var(--font-display)]">
              Give your team a head start on every repo
            </h2>
            <p className="max-w-md text-balance text-[var(--color-text-secondary)]">
              Free while you&apos;re exploring public repositories. Upgrade when you&apos;re ready for private repos and team seats.
            </p>
            <Button size="lg">
              Start for free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
