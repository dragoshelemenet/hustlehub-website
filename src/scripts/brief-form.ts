/**
 * Direct brief form on hustlehub.ro -> POST https://wsod.cloud/api/public/lead (CORS allowed for hustlehub.ro).
 * Consent checkbox required; attribution (UTM / referrer / anonymous Pulse session id) is optional and legal.
 */
const LEAD_ENDPOINT = "https://wsod.cloud/api/public/lead";
const WA_NUMBER = "40790758134";

const MSG = {
  required: "Te rugăm să completezi câmpurile obligatorii și să accepți politica de confidențialitate.",
  sending: "Se trimite…",
  success: "Mulțumim! Cererea a fost trimisă. Îți răspundem în cel mai scurt timp.",
  error: "Nu am putut trimite cererea. Încearcă din nou sau scrie-ne pe WhatsApp.",
  waCta: "Trimite și pe WhatsApp →",
};

function getAttribution() {
  const qs = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
    .map((key) => {
      const value = qs.get(key);
      return value ? `${key}=${value}` : "";
    })
    .filter(Boolean)
    .join(" / ")
    .slice(0, 200);
  const clickId =
    ["gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid", "yclid"].find((k) => qs.get(k)) || "";
  let sid = "";
  try {
    sid = window.sessionStorage.getItem("hh_pulse_sid") || "";
  } catch {
    // ignore
  }
  return {
    site: "hustlehub",
    sid,
    referrer: document.referrer || "",
    landingPage: window.location.pathname || "/",
    utm,
    clickId,
  };
}

export function initBriefForm() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const form = document.getElementById("hhBriefForm") as HTMLFormElement | null;
  if (!form) return;
  const status = document.getElementById("hhBriefStatus");
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  const setStatus = (text: string, state: "error" | "success" | "sending") => {
    if (!status) return;
    status.dataset.state = state;
    status.textContent = text;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("contact") || "").trim();
    const service = String(fd.get("service") || "Altele").trim();
    const details = String(fd.get("details") || "").trim();
    const website = String(fd.get("website") || "").trim();
    const gdpr = fd.get("gdpr") === "on";

    if (name.length < 2 || contact.length < 5 || details.length < 10 || !gdpr) {
      setStatus(MSG.required, "error");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    setStatus(MSG.sending, "sending");

    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          service,
          budget: "",
          details,
          pagePath: window.location.pathname || "/",
          website,
          consent: gdpr,
          ...getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data?.ok) {
        setStatus(data?.error || MSG.error, "error");
        return;
      }

      form.reset();
      if (status) {
        status.dataset.state = "success";
        status.textContent = MSG.success + " ";
        const waText = `Salut HustleHub! Sunt ${name}. ${service}. ${details}`;
        const link = document.createElement("a");
        link.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = MSG.waCta;
        status.appendChild(link);
      }
      try {
        window.dispatchEvent(new CustomEvent("hh:pulse-lead", { detail: "Formular: " + service }));
      } catch {
        // ignore
      }
    } catch {
      setStatus(MSG.error, "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
