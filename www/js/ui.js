// Ortak yardımcılar: ekran çizme, üst çubuk, konfeti, sesli yönerge ve tekrar.
AD.ui = (function () {
  const appEl = () => document.getElementById('app');
  const rand = n => Math.floor(Math.random() * n);
  const pick = a => a[rand(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function render(html) { const el = appEl(); el.innerHTML = html; return el; }

  // o.back: 'map' | 'palace' | null, o.sound: 🔊 düğmesi, o.mid: ortadaki içerik
  function topbar(o) {
    o = o || {};
    const icon = { map: '🗺️', palace: '🏰' }[o.back] || '';
    return `<header class="topbar">
      <div class="tb-side">${o.back ? `<button class="rbtn" data-act="back" aria-label="Geri">${icon}</button>` : ''}${o.sound ? `<button class="rbtn" data-act="say" aria-label="Tekrar dinle">🔊</button>` : ''}</div>
      <div class="tb-mid">${o.mid || ''}</div>
      <div class="tb-side right"><div class="stars">⭐ <b>${AD.store.stars()}</b></div><button class="rbtn gear" data-act="parent" aria-label="Ebeveyn">⚙️</button></div>
    </header>`;
  }
  function bindTop(root, onBack) {
    root.querySelectorAll('[data-act]').forEach(b => {
      const a = b.dataset.act;
      if (a === 'back') b.onclick = () => { AD.sfx.tap(); if (onBack) onBack(); };
      if (a === 'say') b.onclick = () => { AD.sfx.tap(); repeatPrompt(); };
      if (a === 'parent') b.onclick = () => AD.parent.gate();
    });
  }

  function confetti(n) {
    const items = ['⭐', '✨', '💖', '🌸', '💗'];
    for (let i = 0; i < (n || 24); i++) {
      const d = document.createElement('div');
      d.className = 'conf';
      d.textContent = pick(items);
      d.style.left = rand(100) + 'vw';
      d.style.animationDelay = (Math.random() * 0.5) + 's';
      d.style.fontSize = (3 + rand(4)) + 'vmin';
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 2600);
    }
  }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  // Sesli yönerge: 🔊 ile tekrar dinlenir; çocuk bir süre dokunmazsa kendiliğinden tekrarlanır.
  let promptParts = null, idle = null, reps = 0;
  const IDLE_MS = 11000;
  function prompt(parts) { promptParts = parts; reps = 0; AD.speech.say(parts); arm(); }
  function arm() {
    clearTimeout(idle);
    if (!promptParts) return;
    idle = setTimeout(() => {
      if (promptParts && reps < 2) { reps++; AD.speech.say(promptParts); arm(); }
    }, IDLE_MS);
  }
  function repeatPrompt() { if (promptParts) { AD.speech.say(promptParts); arm(); } }
  function clearPrompt() { promptParts = null; clearTimeout(idle); }
  document.addEventListener('pointerdown', () => { if (promptParts) arm(); }, true);

  const NUM_TR = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'];
  const NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const PRAISE = ['Ne güzel renkler seçtin!', 'Harika iş çıkardın!', 'Çok dikkatli çalıştın!', 'Tam istediği gibi oldu!', 'Süper bir kuaförsün!'];

  return { render, topbar, bindTop, confetti, shake, prompt, repeatPrompt, clearPrompt, rand, pick, shuffle, esc, NUM_TR, NUM_EN, PRAISE };
})();
