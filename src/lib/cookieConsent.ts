export type CookieConsentChoice = "all" | "essential";

export const COOKIE_CONSENT_NAME = "locallens_cookie_consent";
export const COOKIE_CONSENT_EVENT = "locallens:cookie-consent-change";
export const OPEN_COOKIE_BANNER_EVENT = "locallens:open-cookie-banner";

function readCookieValue(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function getCookieConsent(): CookieConsentChoice | null {
  if (typeof window === "undefined") return null;
  const fromCookie = readCookieValue(COOKIE_CONSENT_NAME);
  if (fromCookie === "all" || fromCookie === "essential") {
    return fromCookie;
  }
  try {
    const fromStorage = window.localStorage.getItem(COOKIE_CONSENT_NAME);
    if (fromStorage === "all" || fromStorage === "essential") {
      return fromStorage;
    }
  } catch {
    // ignore
  }
  return null;
}

/**
 * Grava o consentimento em `.locallens.com.br` para que o visitante que aceitar no site
 * não precise responder novamente ao entrar em `app.locallens.com.br`.
 */
export function setCookieConsent(choice: CookieConsentChoice): void {
  if (typeof window === "undefined") return;

  const maxAgeSeconds = 60 * 60 * 24 * 180; // 180 dias
  const host = window.location.hostname.toLowerCase();
  const isProdDomain = host === "locallens.com.br" || host.endsWith(".locallens.com.br");
  const isHttps = window.location.protocol === "https:";

  const parts = [
    `${COOKIE_CONSENT_NAME}=${encodeURIComponent(choice)}`,
    `Path=/`,
    `Max-Age=${maxAgeSeconds}`,
    `SameSite=Lax`,
  ];
  if (isProdDomain) {
    parts.push("Domain=.locallens.com.br");
  }
  if (isHttps) {
    parts.push("Secure");
  }
  document.cookie = parts.join("; ");

  try {
    window.localStorage.setItem(COOKIE_CONSENT_NAME, choice);
  } catch {
    // ignore
  }

  window.dispatchEvent(
    new CustomEvent<CookieConsentChoice>(COOKIE_CONSENT_EVENT, { detail: choice })
  );
}

export function openCookiePreferencesBanner(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_BANNER_EVENT));
}
