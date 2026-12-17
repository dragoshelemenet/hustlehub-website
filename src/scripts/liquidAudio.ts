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
    let mode: 'after' | 'before' = 'before';

    // Real-time parallel Web Audio graph: clean Master branch vs. boxy raw mono Vocal branch (exact clip effect)
    let graphReady = false;
    let cleanGain: GainNode | null = null;
    let rawGain: GainNode | null = null;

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

        // Branch 2: Raw unmixed vocal demo (mono, no beat sub-bass, narrow boxy midrange, quieter)
        const mono = ctx.createGain();
        mono.channelCount = 1;
        mono.channelCountMode = 'explicit';
        mono.channelInterpretation = 'speakers';

        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 520;
        hp.Q.value = 0.85;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1850;
        lp.Q.value = 0.85;

        const boxy = ctx.createBiquadFilter();
        boxy.type = 'peaking';
        boxy.frequency.value = 920;
        boxy.Q.value = 1.4;
        boxy.gain.value = 6;

        rawGain = ctx.createGain();
        rawGain.gain.value = mode === 'before' ? 0.36 : 0.0;

        src.connect(mono);
        mono.connect(hp);
        hp.connect(lp);
        lp.connect(boxy);
        boxy.connect(rawGain);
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
      rawGain.gain.setTargetAtTime(mode === 'before' ? 0.36 : 0.0, t, 0.025);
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

    function switchMode(next: 'after' | 'before') {
      if (next === mode) return;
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

    playBtn.addEventListener('click', () => {
      ensureAudioGraph();
      applyModeGains();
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

  // Hover pop (elastic wiggle in + balloon burst out) on album covers
  const covers = Array.from(document.querySelectorAll<HTMLElement>('[data-lp-cover]'));
  if (!covers.length) return;

  let popEl = document.getElementById('audioCoverPop');
  if (!popEl) {
    popEl = document.createElement('div');
    popEl.id = 'audioCoverPop';
    popEl.setAttribute('aria-hidden', 'true');
    popEl.className =
      'gear-hover-pop hidden w-56 overflow-hidden rounded-2xl border border-white/25 bg-obsidian/95 shadow-[0_24px_65px_rgba(0,0,0,0.85)] backdrop-blur-xl';
    popEl.innerHTML =
      '<img id="audioPopImg" src="" alt="" class="aspect-square w-full object-cover" />' +
      '<div class="border-t border-white/10 bg-obsidian/90 px-3 py-2 text-center">' +
      '<div id="audioPopArtist" class="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-signal"></div>' +
      '<div id="audioPopTitle" class="mt-0.5 truncate text-xs font-bold text-white"></div>' +
      '</div>';
    document.body.appendChild(popEl);
  }

  const popImg = popEl.querySelector<HTMLImageElement>('#audioPopImg')!;
  const popArtist = popEl.querySelector<HTMLElement>('#audioPopArtist')!;
  const popTitle = popEl.querySelector<HTMLElement>('#audioPopTitle')!;
  let popTimer: ReturnType<typeof setTimeout> | null = null;

  function spawnCoverBurst(cx: number, cy: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ring = document.createElement('span');
    ring.className = 'gear-burst-ring';
    ring.style.left = `${cx}px`;
    ring.style.top = `${cy}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 380);

    const colors = ['#ffffff', '#f95a1f', '#a78bfa', '#ffffff', '#fb923c', '#ffffff', '#c4b5fd', '#f95a1f'];
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.25 - 0.125);
      const dist = 54 + Math.random() * 34;
      const dot = document.createElement('span');
      dot.className = 'gear-burst-spark';
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
      dot.style.backgroundColor = colors[i % colors.length];
      dot.style.setProperty('--bx', `${Math.round(Math.cos(angle) * dist)}px`);
      dot.style.setProperty('--by', `${Math.round(Math.sin(angle) * dist)}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 400);
    }
  }

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let activeCoverEl: HTMLElement | null = null;

  function showCoverPop(el: HTMLElement) {
    const src = el.dataset.coverSrc;
    if (!src || !popEl) return;
    if (popTimer) {
      clearTimeout(popTimer);
      popTimer = null;
    }
    activeCoverEl = el;
    popImg.src = src;
    popImg.alt = `${el.dataset.coverArtist || ''} — ${el.dataset.coverTitle || ''}`;
    popArtist.textContent = el.dataset.coverArtist || '';
    popTitle.textContent = el.dataset.coverTitle || '';

    const rect = el.getBoundingClientRect();
    const card = el.closest<HTMLElement>('[data-lg-player]');
    const cardRect = card ? card.getBoundingClientRect() : rect;
    const popW = Math.min(224, window.innerWidth - 32);
    const popH = popW + 56;
    popEl.style.width = `${popW}px`;
    const cx = isFinePointer
      ? Math.min(Math.max(rect.left + rect.width / 2, popW / 2 + 12), window.innerWidth - popW / 2 - 12)
      : window.innerWidth / 2;
    // Always float completely ABOVE the player card, or completely BELOW it — never over the Play button!
    let topY: number;
    if (cardRect.top - popH - 12 >= 76) {
      topY = cardRect.top - popH - 12;
      popEl.style.transformOrigin = 'center bottom';
    } else {
      topY = Math.min(cardRect.bottom + 12, window.innerHeight - popH - 12);
      popEl.style.transformOrigin = 'center top';
    }
    popEl.style.left = `${cx}px`;
    popEl.style.top = `${Math.max(12, topY)}px`;

    popEl.classList.remove('hidden', 'is-popping', 'is-open');
    void popEl.offsetWidth;
    popEl.classList.add('is-open');
  }

  function hideCoverPop() {
    if (!popEl || popEl.classList.contains('hidden') || popEl.classList.contains('is-popping')) return;
    const r = popEl.getBoundingClientRect();
    spawnCoverBurst(r.left + r.width / 2, r.top + r.height / 2);
    popEl.classList.remove('is-open');
    void popEl.offsetWidth;
    popEl.classList.add('is-popping');
    activeCoverEl = null;
    popTimer = setTimeout(() => {
      popEl?.classList.add('hidden');
      popEl?.classList.remove('is-popping');
    }, 270);
  }

  covers.forEach((coverEl) => {
    if (isFinePointer) {
      coverEl.addEventListener('mouseenter', () => showCoverPop(coverEl));
      coverEl.addEventListener('mouseleave', () => hideCoverPop());
    } else {
      coverEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (activeCoverEl === coverEl && popEl && !popEl.classList.contains('hidden')) {
          hideCoverPop();
        } else {
          showCoverPop(coverEl);
        }
      });
    }
  });

  if (!isFinePointer) {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (activeCoverEl && !target?.closest('[data-lp-cover]')) {
        hideCoverPop();
      }
    });
    window.addEventListener(
      'scroll',
      () => {
        if (activeCoverEl) hideCoverPop();
      },
      { passive: true }
    );
  }
}
