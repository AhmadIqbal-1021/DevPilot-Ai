import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class lists safely, resolving conflicting utility
 * classes (e.g. "p-2 p-4" -> "p-4") on top of conditional clsx logic.
 * This is the only place className strings should be combined —
 * never concatenate class strings manually in a component.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
