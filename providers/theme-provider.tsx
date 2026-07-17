"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

/**
 * Purpose: single entry point for theme (light/dark/system) state.
 * Responsibilities: wraps next-themes, configured for class-based
 * dark mode ("dark" class on <html>) to match our CSS-variable tokens.
 * Expected props: standard next-themes ThemeProviderProps, forwarded as-is.
 * Future extensibility: additional providers (auth session, query client)
 * will compose alongside this one in app/layout.tsx without touching
 * this file — each provider owns exactly one concern.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
