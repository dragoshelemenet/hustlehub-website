/**
 * WSOD Pulse — consent-gated, cookieless audience measurement for hustlehub.ro.
 * Sends page views / duration / WhatsApp & phone clicks to wsod.cloud/api/public/pulse-hit
 * (site key "hustlehub") ONLY after the visitor accepts optional cookies ("Acceptă toate").
 * No cookies are created by this script; session id lives in sessionStorage for the tab only.
 */
const PULSE_ENDPOINT = "https://wsod.cloud/api/public/pulse-hit";
const SITE_KEY = "hustlehub";

let started = false;
let teardown: (() => void) | null = null;

function getSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem("hh_pulse_sid");
    if (existing) return existing;
    const sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    window.sessionStorage.setItem("hh_pulse_sid", sid);
    return sid;
  } catch {
    return "anon";
  }
}

function utmString(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const parts = [
      params.get("utm_source"),
      params.get("utm_medium"),
      params.get("utm_campaign"),
    ].filter(Boolean);
    return parts.join(" / ").slice(0, 60);
  } catch {
    return "";
  }
}

function sendPulse(
  ev: "view" | "leave" | "call" | "lead" | "click",
  curPath: string,
  sid: string,
  lang: string,
  dur = 0,
  scrollPct = 0,
  label = ""
) {
  try {
    const attribution: Record<string, string> = {};
    if (ev === "view") {
      try {
        const qs = new URLSearchParams(window.location.search);
        attribution.us = (qs.get("utm_source") || "").slice(0, 60);
        attribution.um = (qs.get("utm_medium") || "").slice(0, 60);
        attribution.uc = (qs.get("utm_campaign") || "").slice(0, 80);
        attribution.ut = (qs.get("utm_term") || "").slice(0, 80);
        attribution.un = (qs.get("utm_content") || "").slice(0, 80);
        attribution.ci =
          ["gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid", "yclid"].find((k) => qs.get(k)) || "";
      } catch {
        // ignore
      }
    }
    const payload = JSON.stringify({
      s: SITE_KEY,
      e: ev,
      p: curPath,
      r: ev === "view" ? document.referrer || "" : "",
      d: dur,
      sc: ev === "leave" ? scrollPct : 0,
      lg: lang,
      vw: `${window.screen?.width || window.innerWidth}x${window.screen?.height || window.innerHeight}`,
      utm: ev === "view" ? utmString() : "",
      lb: label,
      sid,
      ...attribution,
    });
    const blob = new Blob([payload], { type: "text/plain" });
    if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(PULSE_ENDPOINT, blob)) {
      return;
    }
    fetch(PULSE_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore tracking errors
  }
}

function startPulse() {
  if (started || typeof window === "undefined" || typeof document === "undefined") return;
  started = true;

  const curPath = window.location.pathname || "/";
  const sid = getSessionId();
  const langStr = navigator.language || "";
  const startTs = Date.now();
  let maxScroll = 0;

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) {
      const pct = Math.min(100, Math.round((window.scrollY / h) * 100));
      if (pct > maxScroll) maxScroll = pct;
    }
  };

  sendPulse("view", curPath, sid, langStr);
  let sentLeave = false;

  const onLeave = () => {
    if (sentLeave) return;
    sentLeave = true;
    onScroll();
    const secs = Math.round((Date.now() - startTs) / 1000);
    if (secs >= 1) sendPulse("leave", curPath, sid, langStr, secs, maxScroll);
  };

  const onVis = () => {
    if (document.visibilityState === "hidden") onLeave();
  };

  const onPulseClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement | null)?.closest("a, button");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const text = (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (href.startsWith("tel:")) {
      sendPulse("call", curPath, sid, langStr, 0, 0, "Telefon: " + href.replace("tel:", ""));
    } else if (href.includes("wa.me/") || href.includes("whatsapp.com")) {
      sendPulse("lead", curPath, sid, langStr, 0, 0, "WhatsApp · " + (text || curPath));
    } else if (text && a.tagName === "BUTTON") {
      sendPulse("click", curPath, sid, langStr, 0, 0, text);
    }
  };

  const onPulseLead = (e: Event) => {
    const detail = (e as CustomEvent).detail;
    sendPulse("lead", curPath, sid, langStr, 0, 0, typeof detail === "string" && detail ? detail : "Formular");
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("pagehide", onLeave);
  document.addEventListener("click", onPulseClick, { passive: true });
  window.addEventListener("hh:pulse-lead", onPulseLead);

  teardown = () => {
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pagehide", onLeave);
    document.removeEventListener("click", onPulseClick);
    window.removeEventListener("hh:pulse-lead", onPulseLead);
  };
}

function stopPulse() {
  if (teardown) teardown();
  teardown = null;
  started = false;
}

export function initPulse() {
  if (typeof window === "undefined") return;

  const sync = () => {
    const getConsent = (window as unknown as { hhGetConsent?: () => string | null }).hhGetConsent;
    const level = typeof getConsent === "function" ? getConsent() : null;
    if (level === "all") {
      startPulse();
    } else if (started) {
      stopPulse();
    }
  };

  sync();
  window.addEventListener("hh-consent-change", sync);
}
