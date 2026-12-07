// Deniz Sarayı: Deniz Kabuğu Hafıza Oyunu
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const FACES = [
    { k: 'yildiz', tr: 'yıldız', en: 'star', d: () => `<svg class="ico" viewBox="0 0 40 40">${A.star(20, 21, 17, '#ffd23f')}</svg>` },
    { k: 'kalp', tr: 'kalp', en: 'heart', d: () => `<svg class="ico" viewBox="0 0 40 40">${A.heart(20, 21, 16, '#ff4f8b')}</svg>` },
    { k: 'cicek', tr: 'çiçek', en: 'flower', d: () => `<svg class="ico" viewBox="0 0 40 40">${A.flower(20, 20, 17, '#b57cff')}</svg>` },
    { k: 'balik', tr: 'balık', en: 'fish', d: () => I().fish('#ff9a4d') },
    { k: 'balon', tr: 'balon', en: 'balloon', d: () => I().balloon('#4fa8ff') },
    { k: 'mantar', tr: 'mantar', en: 'mushroom', d: () => I().mushroom('#ef3b4b') },
    { k: 'can', tr: 'çan', en: 'bell', d: () => I().bell('#5ccc77') },
    { k: 'kelebek', tr: 'kelebek', en: 'butterfly', d: () => `<svg class="ico" viewBox="0 0 40 40">${A.butterfly(20, 20, 16)}</svg>` }
  ];
  const SHELLS = ['#ffc4d6', '#ffd9b0', '#cfe6ff', '#e4d4ff'];

  AD.games.hafiza = () => AD.game.run({
    id: 'hafiza', place: 'deniz', cls: 'memory-game',
    round: L => (L <= 2 ? 3 : L <= 4 ? 2 : 1),
    makeQ(L) {
      const pairs = [0, 2, 3, 4, 6, 8][L];
      const faces = U.shuffle(FACES).slice(0, pairs);
      return { cards: U.shuffle(faces.concat(faces).map(f => f.k)), pairs, found: 0, miss: 0 };
    },
    show(q, api) {
      const cols = q.cards.length <= 4 ? 2 : q.cards.length <= 8 ? 4 : q.cards.length <= 12 ? 6 : 8;
      api.body.innerHTML = `<div class="memory" style="--cols:${cols}">${q.cards.map((k, i) => `<button class="mcard" data-i="${i}" data-k="${k}"><span class="back">${I().shell(SHELLS[i % SHELLS.length])}</span><span class="face">${FACES.find(f => f.k === k).d()}</span></button>`).join('')}</div>`;
      api.prompt([api.idx === 0 ? 'Deniz kabuklarının altında eş resimler saklanıyor. İki kabuk aç ve eşleri bul!' : 'Eşleri bul!']);
      let open = [], lock = false;
      api.body.querySelectorAll('.mcard').forEach(c => c.onclick = () => {
        if (api.busy || lock || c.classList.contains('open')) return;
        c.classList.add('open');
        AD.sfx.tap();
        open.push(c);
        const f = FACES.find(x => x.k === c.dataset.k);
        if (open.length === 1) { AD.speech.say(U.cap(f.tr)); return; }
        const [a, b] = open;
        open = [];
        if (a.dataset.k === b.dataset.k) {
          a.classList.add('match'); b.classList.add('match');
          AD.sfx.sparkle();
          q.found++;
          if (q.found >= q.pairs) return api.ok(['Bütün eşleri buldun! Hafızan çok güçlü!'], { delay: 2800 });
          AD.speech.say([`İki ${f.tr}!`, ...U.en(f.en)]);
        } else {
          lock = true;
          q.miss++;
          AD.speech.say(`${U.cap(f.tr)}. Eşi değil. Nerede olduklarını aklında tut!`);
          if (q.miss > q.pairs + 2) api.wrong('hafiza');
          setTimeout(() => { a.classList.remove('open'); b.classList.remove('open'); lock = false; }, 1300);
        }
      });
    }
  });
})();
