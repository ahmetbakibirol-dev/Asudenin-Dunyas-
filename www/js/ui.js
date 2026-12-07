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
    const icon = o.backIcon || { map: '🗺️', palace: '🏰' }[o.back] || '↩';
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

  const NUM_TR = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki', 'on üç', 'on dört', 'on beş', 'on altı', 'on yedi', 'on sekiz', 'on dokuz', 'yirmi'];
  const NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const PRAISE = ['Ne güzel renkler seçtin!', 'Harika iş çıkardın!', 'Çok dikkatli çalıştın!', 'Tam istediği gibi oldu!', 'Süper bir kuaförsün!'];
  const GOOD = ['Aferin!', 'Çok güzel!', 'Harika!', 'Doğru!', 'Süpersin!', 'Bravo!', 'Ne güzel dinledin!', 'Çok dikkatlisin!'];

  // İngilizce kelime eşi: ayar açıksa konuşma parçası döndürür ve kelimeyi kaydeder.
  function en(w) {
    if (!AD.en() || !w) return [];
    AD.store.word(w);
    return [{ t: w.charAt(0).toUpperCase() + w.slice(1) + '!', lang: 'en-US' }];
  }
  // Sürükle-bırak: hedefler [data-drop] taşır. opts = { onDrop(target, el) -> true (kabul) | false, onTap(el) }
  function drag(el, opts) {
    el.addEventListener('pointerdown', e => {
      if (el.classList.contains('placed')) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, moved = false;
      const move = ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 8) return;
        if (!moved) {
          moved = true;
          ghost = el.cloneNode(true);
          ghost.classList.add('ghost');
          Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
          document.body.appendChild(ghost);
          el.classList.add('dragging');
        }
        ghost.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
      };
      const up = ev => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        if (!moved) { if (opts.onTap) opts.onTap(el); return; }
        ghost.style.display = 'none';
        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const t = under && under.closest('[data-drop]');
        const accepted = t ? opts.onDrop(t, el) : false;
        el.classList.remove('dragging');
        if (accepted) { ghost.remove(); return; }
        ghost.style.display = '';
        ghost.style.transition = 'transform .3s';
        ghost.style.transform = 'none';
        setTimeout(() => ghost.remove(), 320);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
  }
  // Türkçe -den/-dan/-ten/-tan eki (ör. üç -> üçten, altı -> altıdan)
  function abl(w) {
    const v = (w.match(/[aeıioöuü]/gi) || ['e']).pop().toLowerCase();
    const back = 'aıou'.includes(v);
    const hard = 'fstkçşhp'.includes(w.slice(-1).toLowerCase());
    return w + (hard ? 't' : 'd') + (back ? 'an' : 'en');
  }
  // Türkçe ilgi eki: Pamuk -> Pamuk'un, Bal -> Bal'ın, Buzi -> Buzi'nin
  function gen(w) {
    const vs = w.match(/[aeıioöuüAEIİOÖUÜ]/g) || ['e'];
    const v = vs.pop().toLocaleLowerCase('tr');
    const h = { a: 'ı', ı: 'ı', e: 'i', i: 'i', o: 'u', u: 'u', ö: 'ü', ü: 'ü' }[v] || 'i';
    return w + "'" + (/[aeıioöuü]$/i.test(w) ? 'n' : '') + h + 'n';
  }
  const cap = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

  return { gen, abl, drag, en, cap, render, topbar, bindTop, confetti, shake, prompt, repeatPrompt, clearPrompt, rand, pick, shuffle, esc, NUM_TR, NUM_EN, PRAISE, GOOD };
})();
