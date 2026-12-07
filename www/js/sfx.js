// Yumuşak ses efektleri, çanlar, enstrümanlar ve sakin arka plan müziği: dosya yok, Web Audio ile üretilir.
AD.sfx = (function () {
  let ac = null;
  function ctx() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) ac = new C();
    }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  const on = () => AD.store.state.settings.sfx;

  function tone(freq, start, dur, type, vol, opts) {
    const c = ctx();
    if (!c || !(opts && opts.force) && !on()) return;
    opts = opts || {};
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t = c.currentTime + start;
    if (opts.vibrato) {
      const l = c.createOscillator(), lg = c.createGain();
      l.frequency.value = 5.5; lg.gain.value = freq * 0.012;
      l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.1);
    }
    const att = opts.attack || 0.02;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, t + att);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(opts.out || c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function noise(start, dur, vol, lowpass) {
    const c = ctx();
    if (!c || !on()) return;
    const len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = lowpass || 900;
    g.gain.value = vol || 0.3;
    s.connect(f); f.connect(g); g.connect(c.destination);
    s.start(c.currentTime + start);
  }

  // Pentatonik çanlar: do re mi sol la (ve üst do)
  const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  const INSTR = {
    piyano(f) { tone(f, 0, 0.9, 'triangle', 0.2); tone(f * 2, 0, 0.5, 'sine', 0.05); },
    davul() { tone(110, 0, 0.35, 'sine', 0.45); noise(0, 0.25, 0.35, 600); tone(110, 0.45, 0.35, 'sine', 0.45); noise(0.45, 0.25, 0.35, 600); },
    keman(f) { tone(f, 0, 1.3, 'sawtooth', 0.07, { attack: 0.25, vibrato: true }); },
    flut(f) { tone(f, 0, 1.2, 'sine', 0.18, { attack: 0.12, vibrato: true }); },
    trompet(f) { tone(f, 0, 0.9, 'square', 0.06, { attack: 0.06 }); tone(f * 2, 0, 0.9, 'sine', 0.03); }
  };

  // Sakin arka plan müziği (ayrıca kapatılabilir)
  let musicTimer = null, musicGain = null;
  const TUNE = [0, 2, 4, 2, 3, 2, 1, 0, 2, 4, 5, 4, 3, 1, 2, 0];
  function musicStart() {
    const c = ctx();
    if (!c || musicTimer || !AD.store.state.settings.music) return;
    musicGain = c.createGain(); musicGain.gain.value = 0.35; musicGain.connect(c.destination);
    let i = 0;
    const step = () => {
      if (!AD.store.state.settings.music || document.hidden) return;
      const n = TUNE[i % TUNE.length];
      tone(NOTES[n] / 2, 0, 1.1, 'sine', 0.05, { force: true, out: musicGain, attack: 0.08 });
      if (i % 4 === 0) tone(NOTES[TUNE[i % TUNE.length] % 3] / 4, 0, 2.2, 'triangle', 0.035, { force: true, out: musicGain, attack: 0.2 });
      i++;
    };
    musicTimer = setInterval(step, 620);
  }
  function musicStop() {
    clearInterval(musicTimer); musicTimer = null;
    if (musicGain) { try { musicGain.disconnect(); } catch (e) { /* yok */ } musicGain = null; }
  }

  return {
    unlock: ctx,
    tap() { tone(660, 0, 0.12, 'sine', 0.1); },
    good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle', 0.14)); },
    soft() { tone(392, 0, 0.25, 'sine', 0.1); tone(330, 0.16, 0.3, 'sine', 0.1); },
    sparkle() { [1319, 1568, 1760, 2093].forEach((f, i) => tone(f, i * 0.06, 0.18, 'sine', 0.06)); },
    plop() { tone(520, 0, 0.08, 'sine', 0.14); tone(820, 0.05, 0.1, 'sine', 0.09); },
    pop() { noise(0, 0.12, 0.25, 2500); tone(900, 0, 0.06, 'sine', 0.1); },
    splash() { noise(0, 0.35, 0.18, 1400); tone(300, 0, 0.2, 'sine', 0.08); },
    whoosh() { noise(0, 0.4, 0.12, 700); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.35, 'triangle', 0.13)); },
    NOTES,
    bell(i) { const f = NOTES[i]; tone(f, 0, 1.0, 'sine', 0.22); tone(f * 2.01, 0, 0.6, 'sine', 0.05); tone(f * 3, 0, 0.3, 'triangle', 0.02); },
    pitch(high) { const f = high ? 1318 : 131; tone(f, 0, 0.9, high ? 'sine' : 'triangle', high ? 0.16 : 0.3); tone(f, 0.5, 0.9, high ? 'sine' : 'triangle', high ? 0.16 : 0.3); },
    instr(id) { (INSTR[id] || INSTR.piyano)(523.25); setTimeout(() => (INSTR[id] || INSTR.piyano)(659.25), id === 'davul' ? 900 : 700); },
    musicStart, musicStop,
    music(onOff) { if (onOff) musicStart(); else musicStop(); }
  };
})();
