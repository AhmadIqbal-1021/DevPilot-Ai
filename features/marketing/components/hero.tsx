"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GithubIcon } from "@/components/ui/social-icons";
import { ActivityGraph } from "./activity-graph";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: EASE_PREMIUM },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36">
      {/* ambient background glow — quiet, sits behind everything */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/20 blur-[120px]"
      />

      <Container className="relative flex flex-col items-center text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <Badge variant="accent">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] animate-[var(--animate-pulse-dot)]" />
            Now reading 40M+ public repositories
          </Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 max-w-3xl text-balance text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-[var(--color-text-primary)] font-[family-name:var(--font-display)]"
        >
          The workspace that reads your repos so you don&apos;t have to
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-xl text-balance text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)]"
        >
          DevPilot AI discovers, analyzes, and documents your GitHub
          repositories automatically — so your team spends time shipping,
          not spelunking through undocumented code.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button size="lg" className="w-full sm:w-auto">
            Start for free
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto">
            <GithubIcon className="h-4 w-4" />
            Star on GitHub
          </Button>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-4 text-xs text-[var(--color-text-muted)]"
        >
          No credit card required · Free for open source
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="relative mt-16 w-full max-w-4xl overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-text-muted)]">
              repo-activity.stream
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
              Live
            </span>
          </div>
          <ActivityGraph className="w-full" />
        </motion.div>
      </Container>
    </section>
  );
}
