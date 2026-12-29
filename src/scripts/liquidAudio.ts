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

  // Per-track saved timestamps so pressing Back or switching songs remembers where you left off
  const POS_KEY = 'hh_audio_positions';
  function loadPositions(): Record<string, number> {
    try {
      const raw = sessionStorage.getItem(POS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  }
  function savePosition(trackId: string, time: number) {
    if (!Number.isFinite(time) || time < 0) return;
    try {
      const map = loadPositions();
      map[trackId] = time;
      sessionStorage.setItem(POS_KEY, JSON.stringify(map));
    } catch {
      // ignore storage errors
    }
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
    const afterSub = card.getAttribute('data-after-sub') || 'După Master';
    const beforeSub = card.dataset.beforeSub || 'Versiune anterioară';
    const afterSrc = audio.src;
    const beforeSrc = card.dataset.beforeSrc || '';
    let mode: 'after' | 'before' = 'after';

    function chooseSource(next: 'after' | 'before') {
      if (next === 'before' && !beforeSrc) return;
      mode = next;
      audio!.src = mode === 'before' ? beforeSrc : afterSrc;
    }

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

    function startPlayback() {
      if (audio!.paused) {
        window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
        audio!.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      }
    }

    function switchMode(next: 'after' | 'before') {
      if (next !== mode) {
        const seconds = audio!.currentTime;
        chooseSource(next);
        if (seconds > 0) audio!.currentTime = seconds;
        btnBefore?.classList.toggle('is-active', mode === 'before');
        btnBefore?.classList.toggle('is-before', mode === 'before');
        btnAfter?.classList.toggle('is-active', mode === 'after');
        btnAfter?.classList.toggle('is-after', mode === 'after');
        if (subEl) subEl.textContent = mode === 'after' ? afterSub : beforeSub;
        updateBars();
      }
      startPlayback();
    }

    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (audio.paused) {
        startPlayback();
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    btnBefore?.addEventListener('click', (e) => {
      e.stopPropagation();
      switchMode('before');
    });
    btnAfter?.addEventListener('click', (e) => {
      e.stopPropagation();
      switchMode('after');
    });

    waveEl.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = waveEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = audio.duration || 45;
      audio.currentTime = ratio * dur;
      updateBars();
      startPlayback();
    });

    // Clicking anywhere on another song card auto-plays it (ignoring links & cover lightbox on already-open cards)
    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a, button')) return;
      if (target.closest('[data-lp-cover]') && (card.classList.contains('is-big') || !card.closest('.hh-audio-grid'))) return;
      startPlayback();
    });

    // When a closed square/card in .hh-audio-grid is tapped open on / or /audio/, auto-play it immediately
    window.addEventListener('hh-card-opened', (e) => {
      if ((e as CustomEvent<string>).detail === id) {
        startPlayback();
      }
    });

    // Helper: seek safely (clamping to duration on 45s previews so it doesn't immediately jump to 0:00)
    function applySavedTime(sec: number, autoPlay: boolean) {
      const doApply = () => {
        const dur = Number.isFinite(audio!.duration) && audio!.duration > 0 ? audio!.duration : 0;
        const clamped = dur > 0 ? Math.min(sec, Math.max(0, dur - 0.5)) : sec;
        if (clamped > 0) {
          try { audio!.currentTime = clamped; } catch {}
        }
        updateBars();
        if (autoPlay) {
          window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
          audio!.play().then(() => setPlayingUI(true)).catch(() => {
            setPlayingUI(false);
            const resumeOnce = () => {
              window.removeEventListener('pointerdown', resumeOnce);
              startPlayback();
            };
            window.addEventListener('pointerdown', resumeOnce, { once: true });
          });
        }
      };
      if (audio!.readyState >= 1) {
        doApply();
      } else {
        audio!.addEventListener('loadedmetadata', doApply, { once: true });
        audio!.load();
      }
    }

    // Save seamless playback handoff when opening /versuri/<id>/ or leaving the page
    const saveHandoff = (forcePlaying?: boolean) => {
      try {
        const isPlaying = typeof forcePlaying === 'boolean' ? forcePlaying : !audio.paused;
        if (audio.currentTime > 0.1) savePosition(id, audio.currentTime);
        if (!isPlaying && audio.currentTime <= 0.1) return;
        sessionStorage.setItem(
          'hh_audio_handoff',
          JSON.stringify({
            id,
            time: audio.currentTime || 0,
            playing: isPlaying,
            mode,
            ts: Date.now(),
          })
        );
      } catch {
        // ignore storage errors
      }
    };

    const lyricsLinks = card.querySelectorAll<HTMLAnchorElement>('[data-lp-lyrics]');
    lyricsLinks.forEach((link) => {
      link.addEventListener('click', () => {
        saveHandoff(!audio.paused);
      });
    });

    window.addEventListener('pagehide', () => {
      if (audio.currentTime > 0.1) savePosition(id, audio.currentTime);
      if (!audio.paused) saveHandoff(true);
    });

    function restoreState(fromBfCache = false) {
      try {
        // 1. Check active handoff (e.g. navigating into /versuri/<id>/ or pressing Back from it)
        const raw = sessionStorage.getItem('hh_audio_handoff');
        if (raw) {
          const saved = JSON.parse(raw) as { id?: string; time?: number; playing?: boolean; mode?: 'after' | 'before'; ts?: number };
          if (saved && saved.id === id && saved.ts && Date.now() - saved.ts < 20000) {
            sessionStorage.removeItem('hh_audio_handoff');
            if (beforeSrc && saved.mode === 'before' && mode !== 'before') {
              chooseSource('before');
              btnBefore?.classList.add('is-active', 'is-before');
              btnAfter?.classList.remove('is-active', 'is-after');
              if (subEl) subEl.textContent = beforeSub;
            }
            const resumeAt = Math.max(0, Number(saved.time) || 0);
            // When returning via Back to / or /audio/, keep exact timestamp paused; on /versuri/, continue playing seamlessly
            const isLyricsPage = window.location.pathname.startsWith('/versuri/');
            applySavedTime(resumeAt, Boolean(saved.playing && isLyricsPage));
            return;
          }
        }
        // 2. Otherwise, if this track has a remembered timestamp in sessionStorage, restore it (paused)
        if (!fromBfCache) {
          const pos = loadPositions()[id];
          if (typeof pos === 'number' && pos > 0.5 && audio!.paused && audio!.currentTime < 0.5) {
            applySavedTime(pos, false);
          }
        }
      } catch {
        // ignore storage errors
      }
    }

    restoreState(false);

    // Handle browser Back button restoring page from bfcache
    window.addEventListener('pageshow', (e) => {
      if ((e as PageTransitionEvent).persisted) {
        restoreState(true);
      }
    });

    // Dispatch currentTime for synced lyrics highlighting on /versuri/[slug]
    audio.addEventListener('timeupdate', () => {
      window.dispatchEvent(new CustomEvent('hh-audio-time', { detail: { id, time: audio.currentTime } }));
    });

    // Allow clicking any lyric line on /versuri/[slug] to jump straight to that timestamp & play
    window.addEventListener('hh-audio-seek', (e) => {
      const d = (e as CustomEvent<{ id: string; time: number }>).detail;
      if (!d || d.id !== id) return;
      const doSeek = () => {
        audio.currentTime = Math.max(0, d.time);
        updateBars();
        startPlayback();
      };
      if (audio.readyState >= 1) {
        doSeek();
      } else {
        audio.addEventListener('loadedmetadata', doSeek, { once: true });
        audio.load();
      }
    });

    audio.addEventListener('timeupdate', updateBars);
    audio.addEventListener('loadedmetadata', updateBars);
    audio.addEventListener('ended', () => {
      setPlayingUI(false);
      audio.currentTime = 0;
      savePosition(id, 0);
      updateBars();
    });
    audio.addEventListener('pause', () => {
      setPlayingUI(false);
      if (audio.currentTime > 0.1) savePosition(id, audio.currentTime);
    });
    audio.addEventListener('play', () => setPlayingUI(true));

    window.addEventListener('hh-audio-play', (e) => {
      if ((e as CustomEvent<string>).detail !== id && !audio.paused) {
        if (audio.currentTime > 0.1) savePosition(id, audio.currentTime);
        audio.pause();
        setPlayingUI(false);
      }
    });
  });
}
