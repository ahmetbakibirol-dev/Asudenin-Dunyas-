// Sesli yönergeler: tarayıcıda Web Speech, Android uygulamasında Capacitor TextToSpeech eklentisi.
AD.speech = (function () {
  const hasWeb = 'speechSynthesis' in window;
  let voices = [];
  function loadVoices() { voices = hasWeb ? speechSynthesis.getVoices() : []; }
  if (hasWeb) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  const plugin = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;

  function voiceFor(lang) {
    const p = lang.slice(0, 2).toLowerCase();
    return voices.find(v => v.lang.replace('_', '-').toLowerCase().startsWith(p));
  }

  let token = 0;
  let chain = Promise.resolve();

  function norm(parts) {
    return (Array.isArray(parts) ? parts : [parts]).map(p => typeof p === 'string' ? { t: p } : p);
  }

  // parts: "metin" | ["metin", {t:"Pink!", lang:"en-US"}]
  // opts.queue: true ise konuşan cümleyi kesmeden sıraya ekler.
  function say(parts, opts) {
    const s = AD.store.state.settings;
    if (!s.speech) return;
    parts = norm(parts);
    const queue = opts && opts.queue;
    const rate = s.slow ? 0.75 : 0.92;
    const tts = plugin();

    if (tts) {
      if (!queue) { token++; tts.stop().catch(() => {}); chain = Promise.resolve(); }
      const my = token;
      chain = chain.then(async () => {
        for (const p of parts) {
          if (my !== token) return;
          try { await tts.speak({ text: p.t, lang: p.lang || 'tr-TR', rate, pitch: 1.1 }); } catch (e) { /* yok say */ }
        }
      });
      return;
    }
    if (!hasWeb) return;
    if (!queue) speechSynthesis.cancel();
    for (const p of parts) {
      const u = new SpeechSynthesisUtterance(p.t);
      u.lang = p.lang || 'tr-TR';
      const v = voiceFor(u.lang);
      if (v) u.voice = v;
      u.rate = rate;
      u.pitch = 1.1;
      speechSynthesis.speak(u);
    }
  }

  function stop() {
    token++;
    const tts = plugin();
    if (tts) tts.stop().catch(() => {});
    else if (hasWeb) speechSynthesis.cancel();
  }

  // Ebeveyn ekranındaki uyarı için: cihazda Türkçe ses var mı?
  function hasTurkish() {
    if (plugin()) return true;
    loadVoices();
    return voices.some(v => v.lang.toLowerCase().startsWith('tr'));
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  return { say, stop, hasTurkish };
})();

AD.en = () => AD.store.state.settings.english !== 'off';
