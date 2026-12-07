// Lily'nin İngiliz Bahçesi: Lily yalnızca İngilizce konuşur; Asude ona yardım ederek öğrenir.
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const enS = t => ({ t, lang: 'en-US' });

  const ANIMALS = [['🐱', 'cat', 'kedi'], ['🐶', 'dog', 'köpek'], ['🐰', 'rabbit', 'tavşan'], ['🐻', 'bear', 'ayı'], ['🐟', 'fish', 'balık'], ['🐦', 'bird', 'kuş'], ['🦆', 'duck', 'ördek'], ['🐴', 'horse', 'at']];
  const THINGS = [['tac', 'crown', 'taç'], ['balo', 'dress', 'elbise'], ['parlak', 'shoes', 'ayakkabı'], ['canta', 'bag', 'çanta'], ['kolye', 'necklace', 'kolye']];
  const FRUITS = [['🍎', 'apple', 'elma'], ['🍌', 'banana', 'muz'], ['🍓', 'strawberry', 'çilek'], ['🍊', 'orange', 'portakal']];
  const FEEL = [['happy', 'happy', 'mutlu'], ['sad', 'sad', 'üzgün'], ['surprised', 'surprised', 'şaşkın'], ['joy', 'excited', 'heyecanlı']];

  function makeQ(L, idx) {
    if (L === 1) {
      const cols = U.shuffle(A.COLORS).slice(0, 3);
      return { kind: 'color', opts: cols.map(c => ({ k: c.id, html: `<svg class="ico" viewBox="0 0 40 40">${A.flower(20, 20, 17, c.hex)}</svg>` })), ans: cols[0].id, en: `Lily wants the ${cols[0].en} flower!`, word: cols[0].en, m: cols[0].tr, tr: `Lily ${cols[0].tr} çiçeği istiyor.` };
    }
    if (L === 2) {
      const ns = U.shuffle([1, 2, 3, 4, 5]).slice(0, 3);
      return { kind: 'num', opts: ns.map(n => ({ k: String(n), html: `<span class="apples">${'🍎'.repeat(n)}</span>` })), ans: String(ns[0]), en: `Give me ${U.NUM_EN[ns[0]]} ${ns[0] === 1 ? 'apple' : 'apples'}, please!`, word: U.NUM_EN[ns[0]], m: U.NUM_TR[ns[0]], tr: `Lily ${U.NUM_TR[ns[0]]} elma istiyor.` };
    }
    if (L === 3) {
      const as = U.shuffle(ANIMALS).slice(0, 3);
      return { kind: 'animal', opts: as.map(a => ({ k: a[1], html: I().emo(a[0]) })), ans: as[0][1], en: `Where is the ${as[0][1]}?`, word: as[0][1], m: as[0][2], tr: `Lily ${as[0][2]} nerede diye soruyor.` };
    }
    if (L === 4) {
      if (idx % 2) {
        const fs = U.shuffle(FRUITS).slice(0, 3);
        return { kind: 'fruit', opts: fs.map(f => ({ k: f[1], html: I().emo(f[0]) })), ans: fs[0][1], en: `I am hungry. Can I have the ${fs[0][1]}?`, word: fs[0][1], m: fs[0][2], tr: `Lily ${fs[0][2]} istiyor.` };
      }
      const ts = U.shuffle(THINGS).slice(0, 3);
      return { kind: 'thing', opts: ts.map(t => ({ k: t[1], html: A.itemIcon(t[0]) })), ans: ts[0][1], en: `Lily wants the ${ts[0][1]}!`, word: ts[0][1], m: ts[0][2], tr: `Lily ${ts[0][2]} istiyor.` };
    }
    const fs = U.shuffle(FEEL).slice(0, 3);
    const who = U.pick(A.ANIMALS.filter(a => a !== AD.store.state.companion));
    return { kind: 'feel', opts: fs.map(f => ({ k: f[1], html: A.character(who, {}, f[0]) })), ans: fs[0][1], en: `Which one is ${fs[0][1]}?`, word: fs[0][1], m: fs[0][2], tr: `Hangisi ${fs[0][2]} diye soruyor.` };
  }

  AD.games.lily = () => AD.game.run({
    id: 'lily', place: 'lily', cls: 'lily-game',
    makeQ,
    show(q, api) {
      const B = api.body;
      B.innerHTML = `<div class="lily">
        <div class="ly-left"><div class="who">${A.character('lily', {}, 'happy')}</div><div class="whisper">${A.me('happy')}</div></div>
        <div class="ly-right"><div class="opts three ${q.kind === 'feel' ? 'faces' : ''}">${q.opts.map(o => `<button class="opt card" data-k="${o.k}">${o.html}</button>`).join('')}</div></div></div>`;
      const parts = [];
      if (api.idx === 0) parts.push(enS(`Hello ${AD.store.name('child')}! Can you help me?`));
      parts.push(enS(q.en));
      api.prompt(parts);
      AD.store.word(q.word);
      B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (api.busy) return;
        if (b.dataset.k === q.ans) {
          B.querySelector('.who').innerHTML = A.character('lily', {}, 'joy');
          b.classList.add('right');
          return api.ok([enS(U.pick(['Thank you!', 'Yes! Well done!', 'Wonderful!'])), `Evet! ${U.cap(q.word)}, ${q.m} demek.`], { delay: 3600 });
        }
        const n = api.wrong('ingilizce', [enS('Oh, no. Try again!')], b);
        // Arkadaşı Türkçe fısıldar
        const w = B.querySelector('.whisper');
        w.classList.add('talk');
        AD.speech.say(['Fısıldıyorum: ' + q.tr, enS(q.en)], { queue: true });
        if (n >= 2) api.hint(`[data-k="${q.ans}"]`);
      });
    }
  });
})();
