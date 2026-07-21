"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * Purpose: single QueryClient instance for all server-state (currently
 * just GitHub repo search; future AI/analytics data reuses this).
 * Responsibilities: owns cache defaults only — no feature knowledge.
 * Expected props: children.
 * Future extensibility: devtools can be added here in development
 * builds without touching any feature code.
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
