export type HhConsentLevel = "all" | "essential";

const STORAGE_KEY = "hh_cookie_consent";
const COOKIE_KEY = "hh_cookie_consent";
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60; // 180 days (6 months)

function isLevel(value: string | null | undefined): value is HhConsentLevel {
  return value === "all" || value === "essential";
}

function readCookie(name: string): string | null {
  try {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]+)`));
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

function readConsent(): HhConsentLevel | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLevel(stored)) return stored;
  } catch {
    // localStorage unavailable — fall back to cookie
  }
  const fromCookie = readCookie(COOKIE_KEY);
  return isLevel(fromCookie) ? fromCookie : null;
}

function persistConsent(level: HhConsentLevel) {
  try {
    window.localStorage.setItem(STORAGE_KEY, level);
  } catch {
    // ignore
  }
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_KEY}=${level}; Path=/; Max-Age=${MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  } catch {
    // ignore
  }
}

function applyConsentState(level: HhConsentLevel | null) {
  const banner = document.getElementById("hhCookieBanner");
  if (banner) (banner as HTMLElement).hidden = level !== null;

  // Third-party iframes (Google Maps, YouTube) only receive a `src` after explicit consent.
  document.querySelectorAll<HTMLIFrameElement>("iframe[data-hh-consent-src]").forEach((frame) => {
    if (level === "all") {
      const src = frame.getAttribute("data-hh-consent-src") || "";
      if (src && frame.getAttribute("src") !== src) frame.setAttribute("src", src);
    } else if (frame.getAttribute("src")) {
      frame.removeAttribute("src");
    }
  });

  document.querySelectorAll<HTMLElement>(".hh-consent-gate").forEach((gate) => {
    gate.hidden = level === "all";
  });
}

export function getConsentLevel(): HhConsentLevel | null {
  if (typeof window === "undefined") return null;
  return readConsent();
}

export function setConsentLevel(level: HhConsentLevel) {
  if (typeof window === "undefined") return;
  persistConsent(level);
  applyConsentState(level);
  window.dispatchEvent(new CustomEvent("hh-consent-change", { detail: level }));
}

export function openCookieBanner() {
  const banner = document.getElementById("hhCookieBanner");
  if (!banner) return;
  banner.hidden = false;
  banner.scrollIntoView({ block: "nearest" });
}

export function initConsent() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  applyConsentState(readConsent());

  document.querySelectorAll<HTMLElement>("[data-hh-cookie]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const level = btn.getAttribute("data-hh-cookie");
      if (isLevel(level)) setConsentLevel(level);
    });
  });

  document.querySelectorAll<HTMLElement>("[data-hh-cookie-open]").forEach((btn) => {
    btn.addEventListener("click", openCookieBanner);
  });

  // "Accept and load map" buttons inside consent gates grant full consent.
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest("[data-hh-consent-accept]")) setConsentLevel("all");
  });

  const api = window as unknown as {
    hhGetConsent?: () => HhConsentLevel | null;
    hhSetConsent?: (level: HhConsentLevel) => void;
    hhOpenCookieSettings?: () => void;
  };
  api.hhGetConsent = getConsentLevel;
  api.hhSetConsent = setConsentLevel;
  api.hhOpenCookieSettings = openCookieBanner;
}
