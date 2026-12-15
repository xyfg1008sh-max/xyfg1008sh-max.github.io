// Procedural Web Audio API ASMR sound synthesizer (zero external audio files needed)
window.CurioAudio = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function makeNoiseBuffer(ac, seconds) {
    const len = Math.floor(ac.sampleRate * seconds);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    }
    return buf;
  }

  function makeSmoothNoiseBuffer(ac, seconds, attackRatio = 0.25) {
    const len = Math.floor(ac.sampleRate * seconds);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    const attackLen = Math.max(1, Math.floor(len * attackRatio));
    for (let i = 0; i < len; i++) {
      const env = i < attackLen
        ? i / attackLen
        : Math.pow(1 - (i - attackLen) / Math.max(1, len - attackLen), 1.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    return buf;
  }

  function playPickup() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, 0.058);
    const filt = ac.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(1520, now);
    filt.Q.value = 1.3;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    src.connect(filt).connect(gain).connect(ac.destination);
    src.start(now);
  }

  function playDrop() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(168, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.06);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  function playRotate() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Crisp tactile cardboard twist + subtle cotton flick
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(590 + Math.random() * 55, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.048);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.10, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
    osc.connect(gain).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.058);

    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, 0.038);
    const filt = ac.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = 2100;
    filt.Q.value = 1.6;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.04, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    src.connect(filt).connect(ng).connect(ac.destination);
    src.start(now);
  }

  function playSnap() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Warm oak-and-brass watchmaker lock click + gentle harmonic settle
    const click = ac.createOscillator();
    click.type = 'triangle';
    click.frequency.setValueAtTime(260, now);
    click.frequency.exponentialRampToValueAtTime(110, now + 0.035);
    const cg = ac.createGain();
    cg.gain.setValueAtTime(0.11, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    click.connect(cg).connect(ac.destination);
    click.start(now);
    click.stop(now + 0.045);

    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now + 0.01);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.075);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.10, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain).connect(ac.destination);
    osc.start(now + 0.01);
    osc.stop(now + 0.17);
  }

  function playKeyPress(idx) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = pentatonic[idx % pentatonic.length];

    // Heavy porcelain keycap bottom-out thock
    const thock = ac.createOscillator();
    thock.type = 'triangle';
    thock.frequency.setValueAtTime(210, now);
    thock.frequency.exponentialRampToValueAtTime(84, now + 0.045);
    const tg = ac.createGain();
    tg.gain.setValueAtTime(0.12, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    thock.connect(tg).connect(ac.destination);
    thock.start(now);
    thock.stop(now + 0.052);

    // Crisp ceramic detent click
    const src = ac.createBufferSource();
    src.buffer = makeNoiseBuffer(ac, 0.028);
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 2400;
    f.Q.value = 1.8;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.085, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.026);
    src.connect(f).connect(ng).connect(ac.destination);
    src.start(now);

    // Subtle warm ceramic resonance
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + 0.004);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.09, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(g).connect(ac.destination);
    osc.start(now + 0.004);
    osc.stop(now + 0.2);
  }

  function playBrassPress() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.08);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  function playClear() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.075, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playPaperSlide(direction = 'out') {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const dur = direction === 'out' ? 0.38 : 0.42;
    const src = ac.createBufferSource();
    src.buffer = makeSmoothNoiseBuffer(ac, dur, direction === 'out' ? 0.22 : 0.35);
    const filt = ac.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(direction === 'out' ? 1150 : 920, now);
    filt.frequency.exponentialRampToValueAtTime(direction === 'out' ? 680 : 1380, now + dur);
    filt.Q.value = 1.1;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.065, now + dur * 0.28);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filt).connect(g).connect(ac.destination);
    src.start(now);
  }

  function playError() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    [0, 0.115].forEach((delay, i) => {
      const osc = ac.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(i === 0 ? 185 : 142, now + delay);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.13, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.095);
      osc.connect(g).connect(ac.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.1);
    });
  }

  function playUnlock() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Sequential watchmaker amber-jewel chime + warm brass harmonic release
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      const t = now + i * 0.095;
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(g).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  function playMirrorClick() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Crisp watchmaker brass detent + crystalline optical glass harmonic
    const ping = ac.createOscillator();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(1480 + Math.random() * 60, now);
    ping.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
    const pg = ac.createGain();
    pg.gain.setValueAtTime(0.065, now);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    ping.connect(pg).connect(ac.destination);
    ping.start(now);
    ping.stop(now + 0.12);

    const tick = ac.createOscillator();
    tick.type = 'triangle';
    tick.frequency.setValueAtTime(420, now);
    tick.frequency.exponentialRampToValueAtTime(180, now + 0.028);
    const tg = ac.createGain();
    tg.gain.setValueAtTime(0.085, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    tick.connect(tg).connect(ac.destination);
    tick.start(now);
    tick.stop(now + 0.036);
  }

  function playSunGemIgnite() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Luminous sunlit crystal chord when Level 07A beam ignites the final Sun-Gem
    [587.33, 880.0, 1174.66, 1479.98].forEach((freq, i) => {
      const t = now + i * 0.065;
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
      osc.connect(g).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    });
  }

  function playMatchClink() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    // Dry birch wood stick landing cleanly inside hollow satin-brass ash dish
    const wood = ac.createOscillator();
    wood.type = 'triangle';
    wood.frequency.setValueAtTime(860 + Math.random() * 80, now);
    wood.frequency.exponentialRampToValueAtTime(340, now + 0.038);
    const wg = ac.createGain();
    wg.gain.setValueAtTime(0.09, now);
    wg.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    wood.connect(wg).connect(ac.destination);
    wood.start(now);
    wood.stop(now + 0.045);

    const brass = ac.createOscillator();
    brass.type = 'sine';
    brass.frequency.setValueAtTime(1760, now + 0.008);
    const bg = ac.createGain();
    bg.gain.setValueAtTime(0.032, now + 0.008);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    brass.connect(bg).connect(ac.destination);
    brass.start(now + 0.008);
    brass.stop(now + 0.15);
  }

  function playHubHover() {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.032);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.025, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(g).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  function playHubZoom(direction = 'in') {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const dur = 0.34;
    const src = ac.createBufferSource();
    src.buffer = makeSmoothNoiseBuffer(ac, dur, direction === 'in' ? 0.32 : 0.2);
    const filt = ac.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(direction === 'in' ? 520 : 1080, now);
    filt.frequency.exponentialRampToValueAtTime(direction === 'in' ? 1180 : 480, now + dur);
    filt.Q.value = 1.2;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.052, now + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filt).connect(g).connect(ac.destination);
    src.start(now);

    // Subtle warm harmonic bell accent
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(direction === 'in' ? 523.25 : 659.25, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(direction === 'in' ? 659.25 : 523.25, now + 0.22);
    const og = ac.createGain();
    og.gain.setValueAtTime(0.042, now + 0.04);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(og).connect(ac.destination);
    osc.start(now + 0.04);
    osc.stop(now + 0.28);
  }

  return {
    playPickup,
    playDrop,
    playRotate,
    playSnap,
    playKeyPress,
    playBrassPress,
    playClear,
    playPaperSlide,
    playError,
    playUnlock,
    playMirrorClick,
    playSunGemIgnite,
    playMatchClink,
    playHubHover,
    playHubZoom,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted: () => muted,
  };
})();
