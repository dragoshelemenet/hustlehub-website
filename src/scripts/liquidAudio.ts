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

  // Shared Web Audio context for instant zero-latency Înainte (raw vocal demo) vs După Master switching
  let sharedCtx: AudioContext | null = null;
  function getAudioCtx(): AudioContext | null {
    try {
      if (!sharedCtx) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (Ctx) sharedCtx = new Ctx();
      }
      if (sharedCtx && sharedCtx.state === 'suspended') {
        sharedCtx.resume().catch(() => {});
      }
      return sharedCtx;
    } catch {
      return null;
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
    const beforeSub = 'Înainte · Voce Brută (fără Mix & Master)';
    let mode: 'after' | 'before' = 'after';

    // Real-time parallel Web Audio graph: clean Master branch vs. center-isolated raw unmixed Vocal branch
    let graphReady = false;
    let cleanGain: GainNode | null = null;
    let rawGain: GainNode | null = null;

    function makeRawGritCurve(): Float32Array<ArrayBuffer> {
      const n = 256;
      const curve = new Float32Array(new ArrayBuffer(n * 4));
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        // Subtle raw mic clipping / lo-fi preamp grit without destroying voice clarity
        curve[i] = Math.tanh(x * 1.45) * 0.92;
      }
      return curve;
    }

    function ensureAudioGraph() {
      if (graphReady) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const src = ctx.createMediaElementSource(audio!);

        // Branch 1: Clean Master (untouched full stereo)
        cleanGain = ctx.createGain();
        cleanGain.gain.value = mode === 'after' ? 1.0 : 0.0;
        src.connect(cleanGain);
        cleanGain.connect(ctx.destination);

        // Branch 2: Center-extracted raw vocal (isolates lead vocal from stereo beat, strips 808/hi-hats, raw boxy mic tone)
        const splitter = ctx.createChannelSplitter(2);
        const midSum = ctx.createGain();
        midSum.gain.value = 0.55;
        midSum.channelCount = 1;
        midSum.channelCountMode = 'explicit';
        src.connect(splitter);
        splitter.connect(midSum, 0);
        splitter.connect(midSum, 1);

        // 4th-order HPF @ 290Hz: removes 808 sub-bass & kick drum completely
        const hp1 = ctx.createBiquadFilter();
        hp1.type = 'highpass';
        hp1.frequency.value = 290;
        hp1.Q.value = 0.72;

        const hp2 = ctx.createBiquadFilter();
        hp2.type = 'highpass';
        hp2.frequency.value = 290;
        hp2.Q.value = 0.72;

        // Scoop beat body/mud around 380Hz so voice separates from instrumental
        const mudCut = ctx.createBiquadFilter();
        mudCut.type = 'peaking';
        mudCut.frequency.value = 380;
        mudCut.Q.value = 1.25;
        mudCut.gain.value = -5.5;

        // Raw untreated room/boxy resonance
        const boxy = ctx.createBiquadFilter();
        boxy.type = 'peaking';
        boxy.frequency.value = 760;
        boxy.Q.value = 1.8;
        boxy.gain.value = 4.5;

        // Strong vocal presence boost so lyrics stay super clear & intelligible
        const presence = ctx.createBiquadFilter();
        presence.type = 'peaking';
        presence.frequency.value = 1950;
        presence.Q.value = 1.25;
        presence.gain.value = 7.5;

        // 4th-order LPF @ 3500Hz: strips master air & crisp trap hi-hats
        const lp1 = ctx.createBiquadFilter();
        lp1.type = 'lowpass';
        lp1.frequency.value = 3500;
        lp1.Q.value = 0.72;

        const lp2 = ctx.createBiquadFilter();
        lp2.type = 'lowpass';
        lp2.frequency.value = 3500;
        lp2.Q.value = 0.72;

        const grit = ctx.createWaveShaper();
        grit.curve = makeRawGritCurve();
        grit.oversample = '2x';

        rawGain = ctx.createGain();
        rawGain.gain.value = mode === 'before' ? 0.62 : 0.0;

        midSum.connect(hp1);
        hp1.connect(hp2);
        hp2.connect(mudCut);
        mudCut.connect(boxy);
        boxy.connect(presence);
        presence.connect(lp1);
        lp1.connect(lp2);
        lp2.connect(grit);
        grit.connect(rawGain);
        rawGain.connect(ctx.destination);

        graphReady = true;
      } catch {
        // Fallback if Web Audio cannot attach
      }
    }

    function applyModeGains() {
      const ctx = getAudioCtx();
      if (!ctx || !cleanGain || !rawGain) return;
      const t = ctx.currentTime;
      cleanGain.gain.setTargetAtTime(mode === 'after' ? 1.0 : 0.0, t, 0.025);
      rawGain.gain.setTargetAtTime(mode === 'before' ? 0.62 : 0.0, t, 0.025);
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
      ensureAudioGraph();
      applyModeGains();
      if (audio!.paused) {
        window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
        audio!.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      }
    }

    function switchMode(next: 'after' | 'before') {
      if (next !== mode) {
        mode = next;
        ensureAudioGraph();
        applyModeGains();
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

    // Clicking anywhere on another song card auto-plays it (ignoring links & cover lightbox)
    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a, button, [data-lp-cover]')) return;
      startPlayback();
    });

    // Save seamless playback handoff when opening /versuri/<id>/ or leaving the page while playing
    const saveHandoff = (forcePlaying?: boolean) => {
      try {
        const isPlaying = typeof forcePlaying === 'boolean' ? forcePlaying : !audio.paused;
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
      if (!audio.paused) saveHandoff(true);
    });

    // Restore seamless playback handoff if we just navigated from another page with this track
    try {
      const raw = sessionStorage.getItem('hh_audio_handoff');
      if (raw) {
        const saved = JSON.parse(raw) as { id?: string; time?: number; playing?: boolean; mode?: 'after' | 'before'; ts?: number };
        if (saved && saved.id === id && saved.ts && Date.now() - saved.ts < 20000) {
          sessionStorage.removeItem('hh_audio_handoff');
          if (saved.mode === 'before' && mode !== 'before') {
            mode = 'before';
            btnBefore?.classList.add('is-active', 'is-before');
            btnAfter?.classList.remove('is-active', 'is-after');
            if (subEl) subEl.textContent = beforeSub;
          }
          const resumeAt = Math.max(0, Number(saved.time) || 0);
          const applySeekAndPlay = () => {
            if (resumeAt > 0 && Number.isFinite(audio.duration) && resumeAt < audio.duration) {
              audio.currentTime = resumeAt;
            } else if (resumeAt > 0) {
              try { audio.currentTime = resumeAt; } catch {}
            }
            updateBars();
            if (saved.playing) {
              ensureAudioGraph();
              applyModeGains();
              window.dispatchEvent(new CustomEvent('hh-audio-play', { detail: id }));
              audio.play().then(() => setPlayingUI(true)).catch(() => {
                // If browser blocks autoplay before gesture, resume on first pointer tap
                setPlayingUI(false);
                const resumeOnce = () => {
                  window.removeEventListener('pointerdown', resumeOnce);
                  startPlayback();
                };
                window.addEventListener('pointerdown', resumeOnce, { once: true });
              });
            }
          };
          if (audio.readyState >= 1) {
            applySeekAndPlay();
          } else {
            audio.addEventListener('loadedmetadata', applySeekAndPlay, { once: true });
            audio.load();
          }
        }
      }
    } catch {
      // ignore storage errors
    }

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
