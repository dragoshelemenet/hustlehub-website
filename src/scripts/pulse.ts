import { allowed } from './consent';

export function initPulse() {
  const path = new URL(document.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href || location.origin).pathname;
  let started: number | null = null;
  function send(event: 'view' | 'leave' | 'call' | 'lead', seconds = 0) {
    if (!allowed('stats')) return;
    // Never transmit query parameters, referring URLs, button text or session IDs.
    fetch('https://wsod.cloud/api/public/pulse-hit', {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
      headers:{'Content-Type':'text/plain'},
      body: JSON.stringify({s:'hustlehub', e:event, p:path, d:seconds}),
    }).catch(() => {});
  }
  function sync() {
    if (!allowed('stats')) started = null;
    else if (started === null && !document.hidden) {
      started = Date.now();
      send('view');
    }
  }
  function leave() {
    if (started === null) return;
    const seconds = Math.round((Date.now() - started) / 1000);
    started = null;
    if (seconds > 0) send('leave', seconds);
  }
  document.addEventListener('click', event => {
    const link = (event.target as Element)?.closest('a');
    if (!link || started === null) return;
    if (link.protocol === 'tel:') send('call');
    else if (link.hostname === 'wa.me' || link.hostname.endsWith('.whatsapp.com')) send('lead');
  });
  window.addEventListener('hh-consent-change', sync);
  document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else sync(); });
  window.addEventListener('pagehide', leave);
  sync();
}
