/**
 * Purpose: the one place a `fetch()` call is allowed to happen for
 * any external API. Services call `apiClient.get()`, never `fetch`
 * directly — this is what makes it possible to swap providers, add
 * retries, or add auth headers later without touching every service.
 */
export type ApiErrorKind = "network" | "rate_limited" | "not_found" | "server" | "unknown";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;

  constructor(message: string, kind: ApiErrorKind, status?: number) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

interface GetOptions {
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

async function get<T>(url: string, options: GetOptions = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(url, {
      signal: options.signal,
      headers: { Accept: "application/vnd.github+json", ...options.headers },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err; // let callers distinguish deliberate aborts from real failures
    }
    throw new ApiError(
      "Couldn't reach the server. Check your connection and try again.",
      "network"
    );
  }

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new ApiError(
        "GitHub's public API rate limit was hit. Please wait a minute and try again.",
        "rate_limited",
        response.status
      );
    }
    if (response.status === 404) {
      throw new ApiError("That resource couldn't be found.", "not_found", 404);
    }
    if (response.status >= 500) {
      throw new ApiError(
        "GitHub's API is having trouble right now. Please try again shortly.",
        "server",
        response.status
      );
    }
    throw new ApiError(
      `Request failed with status ${response.status}.`,
      "unknown",
      response.status
    );
  }

  return (await response.json()) as T;
}

export const apiClient = { get };
