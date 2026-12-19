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
  let backdropEl = document.getElementById('gearFocusBackdrop');
  if (!backdropEl) {
    backdropEl = document.createElement('div');
    backdropEl.id = 'gearFocusBackdrop';
    backdropEl.setAttribute('aria-hidden', 'true');
    backdropEl.className = 'gear-focus-backdrop';
    document.body.appendChild(backdropEl);
  }
  if (!popEl) {
    popEl = document.createElement('div');
    popEl.id = 'audioCoverPop';
    popEl.setAttribute('aria-hidden', 'true');
    popEl.className =
      'gear-hover-pop hidden w-64 overflow-hidden rounded-lg border border-white/25 bg-obsidian/95 backdrop-blur-xl';
    popEl.innerHTML =
      '<img id="audioPopImg" src="" alt="" class="aspect-square w-full object-cover" />' +
      '<div class="gear-pop-glass flex items-center justify-between gap-2 px-3 py-2.5">' +
      '<a id="audioPopIg" href="https://www.instagram.com/hustlehubmusic.ro/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] text-zinc-100 transition hover:border-signal/60 hover:bg-white/15 hover:text-white">' +
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />' +
      '<circle cx="12" cy="12" r="4.2" />' +
      '<circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />' +
      '</svg>' +
      '</a>' +
      '<div class="min-w-0 flex-1 text-center">' +
      '<div id="audioPopArtist" class="truncate font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-signal"></div>' +
      '<div id="audioPopTitle" class="mt-0.5 truncate text-xs font-bold text-white"></div>' +
      '</div>' +
      '<a id="audioPopSpotify" href="https://open.spotify.com/" target="_blank" rel="noopener noreferrer" aria-label="Spotify" title="Spotify" class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] text-[#1DB954] transition hover:border-[#1DB954]/60 hover:bg-[#1DB954]/15 hover:text-[#2ee574]">' +
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11.3.18.39.56.21.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.16a.78.78 0 1 1-.46-1.49c3.64-1.1 8.16-.57 11.24 1.33.36.22.48.7.26 1.06zm.11-2.83c-3.23-1.92-8.55-2.1-11.63-1.16a.93.93 0 1 1-.54-1.79c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.96 1.61z" />' +
      '</svg>' +
      '</a>' +
      '</div>';
    document.body.appendChild(popEl);
  }

  const popImg = popEl.querySelector<HTMLImageElement>('#audioPopImg')!;
  const popArtist = popEl.querySelector<HTMLElement>('#audioPopArtist')!;
  const popTitle = popEl.querySelector<HTMLElement>('#audioPopTitle')!;
  const popIg = popEl.querySelector<HTMLAnchorElement>('#audioPopIg')!;
  const popSpotify = popEl.querySelector<HTMLAnchorElement>('#audioPopSpotify')!;
  let popTimer: ReturnType<typeof setTimeout> | null = null;
  let hideDelayTimer: ReturnType<typeof setTimeout> | null = null;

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
    if (hideDelayTimer) {
      clearTimeout(hideDelayTimer);
      hideDelayTimer = null;
    }
    if (popTimer) {
      clearTimeout(popTimer);
      popTimer = null;
    }
    activeCoverEl = el;
    popImg.src = src;
    popImg.alt = `${el.dataset.coverArtist || ''} — ${el.dataset.coverTitle || ''}`;
    popArtist.textContent = el.dataset.coverArtist || '';
    popTitle.textContent = el.dataset.coverTitle || '';
    popIg.href = el.dataset.coverIg || 'https://www.instagram.com/hustlehubmusic.ro/';
    popSpotify.href = el.dataset.coverSpotify || 'https://open.spotify.com/';

    const rect = el.getBoundingClientRect();
    const popW = Math.min(isFinePointer ? 256 : 284, window.innerWidth - 32);
    const popH = popW + 58;
    popEl.style.width = `${popW}px`;

    let cx: number;
    let finalTop: number;
    if (isFinePointer) {
      // Float right beside the hovered cover thumbnail (keeps thumbnail visible, never overhangs left margin or jumps to other cards)
      const fitsRight = rect.right + 14 + popW <= window.innerWidth - 16;
      cx = fitsRight
        ? rect.right + 14 + popW / 2
        : Math.max(popW / 2 + 16, rect.left - 14 - popW / 2);
      finalTop = Math.max(84, Math.min(rect.top - 12, window.innerHeight - popH - 16));
      popEl.style.transformOrigin = fitsRight ? 'left top' : 'right top';
    } else {
      // On mobile/touch, center cleanly over the bokeh backdrop like an artwork lightbox
      cx = window.innerWidth / 2;
      finalTop = Math.max(84, Math.round((window.innerHeight - popH) / 2));
      popEl.style.transformOrigin = 'center center';
    }

    popEl.style.left = `${cx}px`;
    popEl.style.top = `${finalTop}px`;
    backdropEl?.style.setProperty('--gx', `${cx}px`);
    backdropEl?.style.setProperty('--gy', `${Math.round(finalTop + popH / 2)}px`);
    backdropEl?.classList.add('is-active');

    popEl.classList.remove('hidden', 'is-popping', 'is-open');
    void popEl.offsetWidth;
    popEl.classList.add('is-open');
  }

  function hideCoverPop() {
    backdropEl?.classList.remove('is-active');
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

  function scheduleHideCoverPop() {
    if (hideDelayTimer) clearTimeout(hideDelayTimer);
    hideDelayTimer = setTimeout(() => {
      hideDelayTimer = null;
      hideCoverPop();
    }, 140);
  }

  if (isFinePointer) {
    popEl.addEventListener('mouseenter', () => {
      if (hideDelayTimer) {
        clearTimeout(hideDelayTimer);
        hideDelayTimer = null;
      }
    });
    popEl.addEventListener('mouseleave', () => scheduleHideCoverPop());
  }

  covers.forEach((coverEl) => {
    const isCardOpen = () => !!coverEl.closest('[data-lg-player].is-big');
    if (isFinePointer) {
      coverEl.addEventListener('mouseenter', () => {
        if (!isCardOpen()) return;
        showCoverPop(coverEl);
      });
      coverEl.addEventListener('mouseleave', () => scheduleHideCoverPop());
    } else {
      coverEl.addEventListener('click', (e) => {
        // Closed (small) player: clicking the cover simply opens the big player (let click bubble)
        if (!isCardOpen()) return;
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
      if (activeCoverEl && !target?.closest('[data-lp-cover]') && !target?.closest('#audioCoverPop')) {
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
