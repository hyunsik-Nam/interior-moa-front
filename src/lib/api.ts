/* ===========================================
   Interior Moa — API Client
   Communicates with Spring Boot backend
   JWT 토큰 자동 첨부 + Refresh 처리
   =========================================== */

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api";

/* ── Token Management ──────────────────────── */
const TOKEN_KEY = "access_token";
const REFRESH_KEY = "refresh_token";

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

/* ── URL Builder ───────────────────────────── */
interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined | null>;
  skipAuth?: boolean;
}

function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined | null>
): string {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url.toString();
}

/* ── Auth Header Builder ───────────────────── */
function buildHeaders(options?: RequestOptions): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options?.headers,
  };

  if (!options?.skipAuth) {
    const token = getAccessToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

/* ── Token Refresh Logic ───────────────────── */
let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;

async function tryRefreshToken(): Promise<boolean> {
  if (isRefreshing && refreshPromise) return refreshPromise;

  isRefreshing = true;
  refreshPromise = (async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return false;

    try {
      const response = await fetch(buildUrl("/auth/refresh"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        clearTokens();
        return false;
      }

      const data = await response.json();
      if (data.success && data.data) {
        setTokens(data.data.access_token, data.data.refresh_token);
        return true;
      }
      clearTokens();
      return false;
    } catch {
      clearTokens();
      return false;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

/* ── Response Handler ──────────────────────── */
async function handleResponse<T>(
  response: Response,
  retryFn?: () => Promise<Response>
): Promise<T> {
  // 401 → try refresh then retry
  if (response.status === 401 && retryFn) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      const retryResponse = await retryFn();
      if (!retryResponse.ok) {
        const errorBody = await retryResponse.text();
        throw new Error(
          `API Error ${retryResponse.status}: ${retryResponse.statusText} — ${errorBody}`
        );
      }
      return retryResponse.json() as Promise<T>;
    }
    // Refresh failed — redirect to login or throw
    throw new Error("인증이 만료되었습니다. 다시 로그인해 주세요.");
  }

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `API Error ${response.status}: ${response.statusText} — ${errorBody}`
    );
  }
  return response.json() as Promise<T>;
}

/* ── HTTP Methods ──────────────────────────── */
export async function apiGet<T>(
  endpoint: string,
  options?: RequestOptions
): Promise<T> {
  const url = buildUrl(endpoint, options?.params);
  const headers = buildHeaders(options);

  const doFetch = () =>
    fetch(url, { method: "GET", headers: buildHeaders(options) });

  const response = await fetch(url, { method: "GET", headers });
  return handleResponse<T>(response, doFetch);
}

export async function apiPost<T>(
  endpoint: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any,
  options?: RequestOptions
): Promise<T> {
  const url = buildUrl(endpoint, options?.params);
  const headers = buildHeaders(options);

  const doFetch = () =>
    fetch(url, {
      method: "POST",
      headers: buildHeaders(options),
      body: JSON.stringify(body),
    });

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  return handleResponse<T>(response, doFetch);
}

export async function apiPut<T>(
  endpoint: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any,
  options?: RequestOptions
): Promise<T> {
  const url = buildUrl(endpoint, options?.params);
  const headers = buildHeaders(options);

  const doFetch = () =>
    fetch(url, {
      method: "PUT",
      headers: buildHeaders(options),
      body: JSON.stringify(body),
    });

  const response = await fetch(url, {
    method: "PUT",
    headers,
    body: JSON.stringify(body),
  });
  return handleResponse<T>(response, doFetch);
}

export async function apiPatch<T>(
  endpoint: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any,
  options?: RequestOptions
): Promise<T> {
  const url = buildUrl(endpoint, options?.params);
  const headers = buildHeaders(options);

  const doFetch = () =>
    fetch(url, {
      method: "PATCH",
      headers: buildHeaders(options),
      body: JSON.stringify(body),
    });

  const response = await fetch(url, {
    method: "PATCH",
    headers,
    body: JSON.stringify(body),
  });
  return handleResponse<T>(response, doFetch);
}

export async function apiDelete<T>(
  endpoint: string,
  options?: RequestOptions
): Promise<T> {
  const url = buildUrl(endpoint, options?.params);
  const headers = buildHeaders(options);

  const doFetch = () =>
    fetch(url, { method: "DELETE", headers: buildHeaders(options) });

  const response = await fetch(url, { method: "DELETE", headers });
  return handleResponse<T>(response, doFetch);
}
