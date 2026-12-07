// Yumuşak ses efektleri: dosya yok, Web Audio ile üretilir.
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
  function tone(freq, start, dur, type, vol) {
    const c = ctx();
    if (!c || !AD.store.state.settings.sfx) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t = c.currentTime + start;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  return {
    unlock: ctx,
    tap() { tone(660, 0, 0.12, 'sine', 0.1); },
    good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle', 0.14)); },
    soft() { tone(392, 0, 0.25, 'sine', 0.1); tone(330, 0.16, 0.3, 'sine', 0.1); },
    sparkle() { [1319, 1568, 1760, 2093].forEach((f, i) => tone(f, i * 0.06, 0.18, 'sine', 0.06)); },
    plop() { tone(520, 0, 0.08, 'sine', 0.14); tone(820, 0.05, 0.1, 'sine', 0.09); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.35, 'triangle', 0.13)); }
  };
})();
