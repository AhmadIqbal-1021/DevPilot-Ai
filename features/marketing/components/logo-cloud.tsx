import { Container } from "@/components/ui/container";

const marks = ["NORTHWIND", "VECTRA", "OPENFRAME", "KODA", "ARBORLABS", "PIXELDOCK"];

/**
 * Purpose: lightweight social-proof strip beneath the hero.
 * Note: uses invented wordmarks rather than real company logos —
 * claiming real customers without evidence would be misleading. Swap
 * for real logo assets once genuine customers can be named.
 */
export function LogoCloud() {
  return (
    <div className="border-y border-[var(--color-border)] bg-[var(--color-bg-subtle)] py-10">
      <Container>
        <p className="mb-6 text-center text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
          Trusted by engineering teams building in the open
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70 grayscale">
          {marks.map((mark) => (
            <span
              key={mark}
              className="font-[family-name:var(--font-mono)] text-sm font-medium tracking-wide text-[var(--color-text-secondary)]"
            >
              {mark}
            </span>
          ))}
        </div>
      </Container>
    </div>
  );
}
