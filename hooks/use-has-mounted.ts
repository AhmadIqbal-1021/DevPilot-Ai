import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Purpose: know when we're safely past hydration on the client.
 * Responsibilities: returns false during SSR/first paint, true after.
 * Used by any component that reads client-only state (theme, window
 * size, localStorage) to avoid a hydration mismatch.
 */
export function useHasMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
