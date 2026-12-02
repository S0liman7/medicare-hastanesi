import type { ApiError } from '@medicare/shared';

/** An API failure with the server's stable error code (translated in the UI). */
export class ApiRequestError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

/**
 * Thin fetch wrapper for /api/v1. Phase 2 adds the access token and the
 * refresh-token retry here, so every caller gets them for free.
 */
export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`/api/v1${path}`, {
    headers: { Accept: 'application/json' },
    credentials: 'include',
    signal,
  });
  if (!res.ok) {
    let body: Partial<ApiError> = {};
    try {
      body = (await res.json()) as ApiError;
    } catch {
      // Not JSON (proxy error page, server down).
    }
    throw new ApiRequestError(
      res.status,
      body.error?.code ?? 'network_error',
      body.error?.message ?? res.statusText,
    );
  }
  return (await res.json()) as T;
}
