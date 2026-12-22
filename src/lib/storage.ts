const AUTH_STORAGE_KEY = "spacelayer.auth.session";

export function readStoredSession(): string | null {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeStoredSession(value: string): void {
  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearAllClientAuthState(): void {
  try {
    window.localStorage.clear();
  } catch {
    // Fallback removal if full clear is restricted
  }

  try {
    window.sessionStorage.clear();
  } catch {
    // Ignore
  }

  // Expire all JS-accessible cookies across common paths
  const cookies = document.cookie ? document.cookie.split(";") : [];
  const paths = ["/", "/auth", "/signin", "/signup", "/dashboard"];

  for (const rawCookie of cookies) {
    const name = rawCookie.split("=")[0]?.trim();
    if (!name) continue;
    for (const path of paths) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; SameSite=Lax`;
    }
  }
}
