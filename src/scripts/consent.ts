const KEY = 'hh_cookie_consent';
const TTL = 180 * 86400000;
const purposes = ['maps', 'youtube', 'stats'] as const;
type Purpose = typeof purposes[number];
type Choices = Record<Purpose, boolean>;
type Consent = Choices & { version: 2; saved: number };
const options = (on: boolean): Choices => ({ maps: on, youtube: on, stats: on });
let blocked = false;

// Only dated, purpose-specific choices are valid. Never use an undated legacy
// value, a duplicate cookie, or a more permissive fallback after withdrawal.
function read(): Consent | null {
  if (blocked) return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const item = JSON.parse(raw);
    const age = Date.now() - item?.saved;
    if (item?.version === 2 && Number.isSafeInteger(item.saved) && age >= 0 && age < TTL &&
        purposes.every((key) => typeof item[key] === 'boolean')) return item;
  } catch { /* Invalid or blocked storage defaults to essential only. */ }
  return null;
}

export const allowed = (purpose: Purpose) => read()?.[purpose] === true;

export function initConsent() {
  const banner = document.getElementById('hhCookieBanner');
  if (!banner) return;
  const panel = banner.querySelector<HTMLElement>('.hh-cookie-inner')!;
  const fields = banner.querySelectorAll<HTMLInputElement>('input[data-purpose]');
  const warning = document.getElementById('hhCookieWarning')!;
  const hint = document.getElementById('hhVideoHint')!;
  const isLegal = /^\/(cookies|confidentialitate|termeni)\/?$/.test(location.pathname);
  let expiry: number | undefined;
  let previous: HTMLElement | null = null;
  let pendingVideo: (() => void) | null = null;

  // Clear the former duplicate consent and the obsolete tab id. Keep unrelated storage intact.
  try { document.cookie = KEY + '=; Path=/; Max-Age=0; SameSite=Lax'; } catch {}
  try { sessionStorage.removeItem('hh_pulse_sid'); } catch {}
  try { if (!read()) localStorage.removeItem(KEY); } catch {}

  const toggle = banner.querySelector<HTMLButtonElement>('.hh-toggle')!;
  const choicesPanel = banner.querySelector<HTMLElement>('#hh-options')!;
  const saveButton = banner.querySelector<HTMLButtonElement>('[data-hh-cookie=save]')!;
  function expand(value: boolean) {
    toggle.setAttribute('aria-expanded', String(value));
    choicesPanel.hidden = saveButton.hidden = !value;
  }
  toggle.addEventListener('click', () => expand(choicesPanel.hidden));
  function show(selected: Choices, focus = false) {
    expand(focus);
    fields.forEach(input => { input.checked = selected[input.dataset.purpose as Purpose]; });
    hint.hidden = !pendingVideo;
    warning.hidden = true;
    banner!.hidden = false;
    panel.scrollTop = 0;
    if (focus) banner!.querySelector<HTMLInputElement>(pendingVideo ? '[data-purpose=youtube]' : 'input')!.focus({preventScroll:true});
  }

  function open(play?: () => void) {
    previous = document.activeElement as HTMLElement;
    pendingVideo = play || null;
    show(read() || options(false), true);
  }

  function close() {
    banner!.hidden = true;
    pendingVideo = null;
    previous?.focus({preventScroll:true});
    previous = null;
  }

  function refresh() {
    const entry = read();
    window.clearTimeout(expiry);
    if (entry) {
      // setTimeout only accepts ~24 days. Also check at send time and on page restore.
      expiry = window.setTimeout(() => {
        if (read()) refresh();
        else {
          try { localStorage.removeItem(KEY); } catch {}
          refresh();
        }
      }, Math.max(100, Math.min(2147483647, entry.saved + TTL - Date.now())));
    }
    const selected = entry || options(false);
    if (!entry && !isLegal && !blocked) show(selected);
    else banner!.hidden = true;
    document.querySelectorAll<HTMLIFrameElement>('iframe[data-hh-consent-src]').forEach(frame => {
      if (!selected.maps) frame.removeAttribute('src');
      else if (!frame.hasAttribute('src')) frame.src = frame.dataset.hhConsentSrc!;
    });
    document.querySelectorAll<HTMLElement>('[data-hh-consent-gate=map]').forEach(gate => { gate.hidden = selected.maps; });
    document.querySelectorAll<HTMLImageElement>('[data-hh-yt-cover]').forEach(img => {
      img.dataset.placeholder ||= img.getAttribute('src') || '';
      const url = selected.youtube ? img.dataset.hhYtCover : img.dataset.placeholder;
      if (url && img.getAttribute('src') !== url) img.src = url;
    });
    window.dispatchEvent(new CustomEvent('hh-consent-change', {detail:selected}));
  }

  function save(choices: Choices) {
    try {
      const json = JSON.stringify({...choices, version:2, saved:Date.now()});
      localStorage.setItem(KEY, json);
      if (localStorage.getItem(KEY) !== json) throw new Error('Storage unavailable');
      blocked = false;
    } catch {
      blocked = true;
      try { localStorage.removeItem(KEY); } catch {}
    }
    const play = pendingVideo;
    close();
    refresh();
    if (blocked) {
      show(options(false));
      warning.hidden = false;
      window.setTimeout(() => { if (!warning.hidden) close(); }, 4200);
    } else if (play && allowed('youtube')) play();
  }

  banner.querySelectorAll<HTMLButtonElement>('[data-hh-cookie]').forEach(btn => btn.addEventListener('click', () => {
    const mode = btn.dataset.hhCookie;
    const choices = options(mode === 'all');
    if (mode === 'save') fields.forEach(field => { choices[field.dataset.purpose as Purpose] = field.checked; });
    save(choices);
  }));
  document.querySelectorAll('[data-hh-cookie-open]').forEach(btn => btn.addEventListener('click', () => open()));
  document.querySelectorAll('[data-hh-consent-accept]').forEach(btn => btn.addEventListener('click', () => {
    const choice = read() || options(false);
    save({maps:true, youtube:choice.youtube, stats:choice.stats});
  }));
  window.addEventListener('storage', e => {
    if (e.key === KEY || e.key === null) { pendingVideo = null; refresh(); }
  });
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !read() && banner.hidden) refresh();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !banner.hidden) close(); });
  Object.assign(window, {
    hhOpenCookieSettings: () => open(),
    hhRequestVideo: (play: () => void) => allowed('youtube') ? play() : open(play),
  });
  refresh();
}
