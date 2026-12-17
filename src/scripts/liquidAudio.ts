// Shared controller for all [data-lg-player] Liquid Glass audio cards (wsod.cloud style)
export function initLiquidAudioPlayers() {
  const players = Array.from(document.querySelectorAll('[data-lg-player]'));
  if (!players.length) return;

  function fmt(sec: number): string {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  players.forEach((card) => {
    const audio = card.querySelector('audio') as HTMLAudioElement | null;
    const playBtn = card.querySelector('[data-lp-play]') as HTMLButtonElement | null;
    const icoPlay = card.querySelector('[data-lp-ico-play]');
    const icoPause = card.querySelector('[data-lp-ico-pause]');
    const btnBefore = card.querySelector('[data-lp-before]') as HTMLButtonElement | null;
    const btnAfter = card.querySelector('[data-lp-after]') as HTMLButtonElement | null;
    const subEl = card.querySelector('[data-lp-sub]');
    const waveEl = card.querySelector('[data-lp-wave]') as HTMLElement | null;
    const bars = Array.from(card.querySelectorAll('[data-lp-bar]'));
    const curEl = card.querySelector('[data-lp-cur]');
    const durEl = card.querySelector('[data-lp-dur]');
    if (!audio || !playBtn || !waveEl) return;

    const id = card.getAttribute('data-track-id') || Math.random().toString(36);
    const afterSrc = card.getAttribute('data-after-src') || '';
    const beforeSrc = card.getAttribute('data-before-src') || '';
    const afterSub = card.getAttribute('data-after-sub') || 'După Master';
    const beforeSub = card.getAttribute('data-before-sub') || 'Înainte';
    let mode: 'after' | 'before' = 'after';

    function setPlayingUI(on: boolean) {
      card.classList.toggle('is-playing', on);
      icoPlay?.classList.toggle('hidden', on);
      icoPause?.classList.toggle('hidden', !on);
    }

    function updateBars() {
      const dur = audio!.duration || 0;
      const ratio = dur > 0 ? Math.min(1, Math.max(0, audio!.currentTime / dur)) : 0;
      bars.forEach((b, i) => {
        const filled = i / bars.length <= ratio;
        b.classList.toggle('is-filled', filled);
        b.classList.toggle('is-after', mode === 'after');
        b.classList.toggle('is-before', mode === 'before');
      });
      waveEl?.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      if (curEl) curEl.textContent = fmt(audio!.currentTime);
      if (durEl && dur > 0) durEl.textContent = fmt(dur);
    }

    function switchMode(next: 'after' | 'before') {
      if (next === mode) return;
      if (next === 'before' && !beforeSrc) return;
      const wasPlaying = !audio!.paused;
      const savedTime = audio!.currentTime || 0;
      mode = next;
      audio!.src = mode === 'after' ? afterSrc : beforeSrc;
      btnBefore?.classList.toggle('is-active', mode === 'before');
      btnBefore?.classList.toggle('is-before', mode === 'before');
      btnAfter?.classList.toggle('is-active', mode === 'after');
      btnAfter?.classList.toggle('is-after', mode === 'after');
      if (subEl) subEl.textContent = mode === 'after' ? afterSub : beforeSub;

      const onMeta = () => {
        if (savedTime > 0 && Number.isFinite(audio!.duration) && savedTime < audio!.duration) {
          audio!.currentTime = savedTime;
        }
        updateBars();
        if (wasPlaying) {
          window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
          audio!.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
        }
        audio!.removeEventListener('loadedmetadata', onMeta);
      };
      audio!.addEventListener('loadedmetadata', onMeta);
      audio!.load();
    }

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
        audio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    btnBefore?.addEventListener('click', () => switchMode('before'));
    btnAfter?.addEventListener('click', () => switchMode('after'));

    waveEl.addEventListener('click', (e) => {
      const rect = waveEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = audio.duration || 45;
      audio.currentTime = ratio * dur;
      updateBars();
    });

    audio.addEventListener('timeupdate', updateBars);
    audio.addEventListener('loadedmetadata', updateBars);
    audio.addEventListener('ended', () => {
      setPlayingUI(false);
      audio.currentTime = 0;
      updateBars();
    });
    audio.addEventListener('pause', () => setPlayingUI(false));
    audio.addEventListener('play', () => setPlayingUI(true));

    window.addEventListener('hh-audio-play', (e) => {
      if ((e as CustomEvent<string>).detail !== id && !audio.paused) {
        audio.pause();
        setPlayingUI(false);
      }
    });
  });
}
