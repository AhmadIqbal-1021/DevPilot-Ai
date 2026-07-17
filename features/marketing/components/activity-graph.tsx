"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Purpose: the hero's signature element. Reinterprets the developer's
 * most familiar artifact — the GitHub contribution graph — as an
 * ambient, glowing "repo activity pulse" rather than a literal chart.
 * Responsibilities: purely decorative/ambient; renders a deterministic
 * pseudo-random grid so server and client markup match (no hydration
 * mismatch) and staggers a subtle pulse across it.
 * Expected props: rows/cols to resize for different breakpoints.
 * Future extensibility: Week 2+ can swap the deterministic seed for
 * a real activity feed from the GitHub API service layer while
 * keeping this exact rendering contract (rows of intensity 0–3).
 */
interface ActivityGraphProps {
  rows?: number;
  cols?: number;
  className?: string;
}

function seededIntensity(seed: number) {
  const x = Math.sin(seed * 999) * 10000;
  const frac = x - Math.floor(x);
  if (frac > 0.86) return 3;
  if (frac > 0.68) return 2;
  if (frac > 0.42) return 1;
  return 0;
}

const INTENSITY_STYLES = [
  "bg-[var(--color-border)]",
  "bg-[var(--color-accent-soft)]",
  "bg-[var(--color-accent)]/60",
  "bg-[var(--color-accent)]",
];

export function ActivityGraph({ rows = 7, cols = 24, className }: ActivityGraphProps) {
  const cells = useMemo(() => {
    const grid: { intensity: number; delay: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const intensity = seededIntensity(r * cols + c + 1);
        grid.push({ intensity, delay: (r + c) * 0.035 });
      }
    }
    return grid;
  }, [rows, cols]);

  return (
    <div
      className={cn("grid gap-[5px]", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      role="img"
      aria-label="Ambient visualization of repository commit activity"
    >
      {cells.map((cell, i) => (
        <motion.span
          key={i}
          className={cn("aspect-square rounded-[2px]", INTENSITY_STYLES[cell.intensity])}
          initial={{ opacity: 0.3 }}
          animate={cell.intensity > 1 ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.3 }}
          transition={
            cell.intensity > 1
              ? { duration: 2.6, repeat: Infinity, delay: cell.delay, ease: "easeInOut" }
              : undefined
          }
        />
      ))}
    </div>
  );
}
