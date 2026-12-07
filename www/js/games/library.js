// Saray Kütüphanesi: Harfler ve ilk sesler (okumaya hazırlık)
AD.games = AD.games || {};
(function () {
  const U = AD.ui, I = () => AD.items;
  const WORDS = {
    A: ['🐝', 'arı'], B: ['🐟', 'balık'], C: ['🧥', 'ceket'], Ç: ['🌸', 'çiçek'], D: ['🍦', 'dondurma'], E: ['🍎', 'elma'],
    F: ['🐘', 'fil'], G: ['☀️', 'güneş'], H: ['🥕', 'havuç'], İ: ['🐄', 'inek'], K: ['🐱', 'kedi'], L: ['🍋', 'limon'],
    M: ['🍌', 'muz'], O: ['🚌', 'otobüs'], Ö: ['🦆', 'ördek'], P: ['🎂', 'pasta'], R: ['🚀', 'roket'], S: ['⏰', 'saat'],
    Ş: ['☂️', 'şemsiye'], T: ['🐰', 'tavşan'], U: ['✈️', 'uçak'], Ü: ['🍇', 'üzüm'], Y: ['⭐', 'yıldız'], Z: ['🦒', 'zürafa']
  };
  const ALL = Object.keys(WORDS);
  const COMMON = ['A', 'E', 'İ', 'O', 'U', 'M', 'K', 'L', 'S', 'T', 'B', 'D', 'R', 'Y', 'P'];

  function nameLetters() {
    const n = AD.store.name('child').toLocaleUpperCase('tr').replace(/[^A-ZÇĞİÖŞÜ]/g, '');
    const s = [...new Set(n.split(''))].filter(c => WORDS[c]);
    return s.length >= 3 ? s : ['A', 'S', 'U', 'D', 'E'];
  }
  const others = (t, pool, k) => U.shuffle(pool.filter(x => x !== t)).slice(0, k);
  const card = c => `<span class="letter">${c}</span>`;

  AD.games.harf = () => AD.game.run({
    id: 'harf', place: 'kutuphane', cls: 'letter-game',
    makeQ(L, idx) {
      const mine = nameLetters();
      if (L === 1) { const t = mine[idx % mine.length]; return { type: 'find', t, opts: U.shuffle([t, ...others(t, ALL, 2)]) }; }
      if (L === 2) { const t = U.pick(mine); return { type: 'pic', t, opts: U.shuffle([t, ...others(t, ALL, 2)]) }; }
      if (L === 3) { const t = U.pick(mine.concat(COMMON.slice(0, 6))); return { type: 'first', t, opts: U.shuffle([t, ...others(t, ALL, 2)]) }; }
      if (L === 4) { const t = U.pick(COMMON); return { type: U.pick(['first', 'pic', 'find']), t, opts: U.shuffle([t, ...others(t, COMMON, 3)]) }; }
      const name = AD.store.name('child').toLocaleUpperCase('tr').replace(/[^A-ZÇĞİÖŞÜ]/g, '').slice(0, 8);
      if (idx % 2 === 0 && name.length >= 2) return { type: 'spell', word: name, tiles: U.shuffle(name.split('').map((c, i) => ({ c, i }))), next: 0 };
      const t = U.pick(COMMON);
      return { type: 'first', t, opts: U.shuffle([t, ...others(t, ALL, 3)]) };
    },
    show(q, api) {
      const B = api.body;
      if (q.type === 'spell') {
        B.innerHTML = `<div class="spell"><div class="slots">${q.word.split('').map((_, i) => `<span class="slot" data-i="${i}"></span>`).join('')}</div>
          <div class="opts">${q.tiles.map(t => `<button class="opt tile" data-c="${t.c}" data-i="${t.i}">${card(t.c)}</button>`).join('')}</div></div>`;
        api.prompt(['Haydi adını yazalım!', `${AD.store.name('child')}: ${q.word.split('').join(', ')}.`, 'Harfleri sırayla dokun.']);
        B.querySelectorAll('.tile').forEach(b => b.onclick = () => {
          if (api.busy || b.classList.contains('gone')) return;
          if (b.dataset.c === q.word[q.next]) {
            B.querySelectorAll('.slot')[q.next].innerHTML = card(b.dataset.c);
            b.classList.add('gone');
            AD.sfx.plop();
            q.next++;
            if (q.next >= q.word.length) return api.ok([`${AD.store.name('child')}! Adını yazdın!`, ...U.en('my name')], { delay: 3200 });
            AD.speech.say(b.dataset.c);
          } else if (api.wrong('harf', [`Bu ${b.dataset.c}. Sıradaki harf ${q.word[q.next]}.`], b) >= 2) api.hint(`.tile[data-c="${q.word[q.next]}"]:not(.gone)`);
        });
        return;
      }
      const w = WORDS[q.t];
      if (q.type === 'find') {
        B.innerHTML = `<div class="lib"><div class="opts three">${q.opts.map(c => `<button class="opt card" data-c="${c}">${card(c)}</button>`).join('')}</div></div>`;
        api.prompt([`${q.t} harfini bul!`, `${q.t}, ${w[1]} kelimesindeki gibi.`]);
        bind(api, q.t, () => [`${q.t} harfi!`, `${q.t}, ${w[1]}!`]);
        return;
      }
      if (q.type === 'pic') {
        B.innerHTML = `<div class="lib"><div class="bigletter">${card(q.t)}</div><div class="opts three">${q.opts.map(c => `<button class="opt card" data-c="${c}">${I().emo(WORDS[c][0])}</button>`).join('')}</div></div>`;
        api.prompt([`Bu ${q.t} harfi.`, `Hangi resim ${q.t} sesiyle başlıyor?`]);
        bind(api, q.t, () => [`${U.cap(w[1])}! ${q.t}, ${w[1]}!`]);
        return;
      }
      B.innerHTML = `<div class="lib"><div class="bigpic">${I().emo(w[0])}</div><div class="opts three">${q.opts.map(c => `<button class="opt card" data-c="${c}">${card(c)}</button>`).join('')}</div></div>`;
      api.prompt([`${U.cap(w[1])}.`, `${U.cap(w[1])} hangi sesle başlıyor?`]);
      bind(api, q.t, () => [`Evet! ${U.cap(w[1])}, ${q.t} ile başlıyor!`]);
    }
  });

  function bind(api, ans, good) {
    api.body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (api.busy) return;
      if (b.dataset.c === ans) { b.classList.add('right'); return api.ok(good()); }
      const c = b.dataset.c;
      if (api.wrong('harf', [`Bu ${c}. ${c}, ${WORDS[c][1]} gibi.`], b, `${ans} yerine ${c}`) >= 2) api.hint(`.opt[data-c="${ans}"]`);
    });
  }
})();
