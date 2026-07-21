import { useEffect, useState } from "react";

/**
 * Purpose: delay reacting to a fast-changing value (typically search
 * input) until it settles. Generic — not GitHub-specific — so any
 * future search/filter UI can reuse it.
 */
export function useDebouncedValue<T>(value: T, delayMs = 350): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timeout);
  }, [value, delayMs]);

  return debounced;
}
