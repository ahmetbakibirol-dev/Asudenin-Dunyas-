// Ağaç Ev: Yapboz ve Gölge Bulma
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;

  // ---------- Yapboz ----------
  function pictureURL(sceneId, who) {
    const sc = AD.scenes.scene(sceneId).replace('<svg class="scene"', '<svg width="1600" height="1000"');
    const ch = A.character(who, AD.store.state.worn[who] || {}, 'joy').replace(/<svg class="char"[^>]*?viewBox/, '<svg x="560" y="170" width="480" height="800" viewBox').replace(/role="img" aria-label="[^"]*"/, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000">${sc}${ch}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  const GRID = [null, [2, 2], [3, 2], [3, 3], [4, 3], [4, 3]];

  AD.games.yapboz = () => AD.game.run({
    id: 'yapboz', place: 'agac', cls: 'puzzle-game',
    round: L => (L <= 2 ? 3 : L <= 4 ? 2 : 1),
    makeQ(L, idx, st) {
      const used = st.prev.map(p => p.scene);
      const scene = U.pick(['saray', 'gol', 'cicek', 'bulut', 'deniz', 'orman', 'lily'].filter(s => !used.includes(s)));
      const who = U.pick(A.ALL);
      const [c, r] = GRID[L];
      return { scene, who, c, r, url: pictureURL(scene, who), guide: L < 5, placed: 0 };
    },
    show(q, api) {
      const B = api.body, n = q.c * q.r;
      const pos = i => { const x = i % q.c, y = Math.floor(i / q.c); return `${q.c > 1 ? (x / (q.c - 1)) * 100 : 0}% ${q.r > 1 ? (y / (q.r - 1)) * 100 : 0}%`; };
      const bg = i => `background-image:url('${q.url}');background-size:${q.c * 100}% ${q.r * 100}%;background-position:${pos(i)}`;
      B.innerHTML = `<div class="puzzle">
        <div class="board" style="--c:${q.c};--r:${q.r}">${q.guide ? `<div class="guide" style="background-image:url('${q.url}')"></div>` : ''}${Array.from({ length: n }, (_, i) => `<div class="pslot" data-drop="${i}"></div>`).join('')}</div>
        <div class="tray" style="--c:${q.c}">${U.shuffle(Array.from({ length: n }, (_, i) => i)).map(i => `<div class="piece" data-i="${i}" style="${bg(i)}"></div>`).join('')}</div>
      </div>`;
      api.prompt([api.idx === 0 ? 'Parçaları resimdeki yerlerine sürükle!' : 'Yeni bir yapboz!']);
      let sel = null;
      const place = (slot, piece) => {
        if (api.busy || slot.classList.contains('full')) return false;
        if (slot.dataset.drop === piece.dataset.i) {
          slot.setAttribute('style', bg(+piece.dataset.i));
          slot.classList.add('full');
          piece.classList.add('placed', 'gone');
          AD.sfx.plop();
          sel = null;
          q.placed++;
          if (q.placed >= n) { B.querySelector('.board').classList.add('done'); return api.ok(['Yapbozu tamamladın!', `İşte ${AD.store.name(q.who)}!`], { delay: 3200 }), true; }
          return true;
        }
        if (api.wrong('yer', ['Bu parça başka bir yere ait. Resme bakalım.'], slot) >= 3) api.hint(`.pslot[data-drop="${piece.dataset.i}"]`);
        return false;
      };
      B.querySelectorAll('.piece').forEach(p => U.drag(p, {
        onDrop: t => place(t, p),
        onTap: () => { B.querySelectorAll('.piece').forEach(x => x.classList.remove('sel')); p.classList.add('sel'); sel = p; AD.sfx.tap(); }
      }));
      B.querySelectorAll('.pslot').forEach(s => s.onclick = () => { if (sel) place(s, sel); });
    }
  });

  // ---------- Gölge Bulma ----------
  const OBJ = [['🍎', 'elma'], ['🍌', 'muz'], ['🍐', 'armut'], ['🍇', 'üzüm'], ['🐱', 'kedi'], ['🐰', 'tavşan'], ['🐘', 'fil'], ['🦒', 'zürafa'], ['🚗', 'araba'], ['✈️', 'uçak'], ['🎈', 'balon'], ['☂️', 'şemsiye']];

  AD.games.golge = () => AD.game.run({
    id: 'golge', place: 'agac', cls: 'shadow-game',
    makeQ(L) {
      const k = L >= 4 ? 4 : 3;
      if (L === 1) { const ids = U.shuffle(AD.items.SHAPES.map(s => s.id)).slice(0, k); return { kind: 'shape', ans: ids[0], opts: U.shuffle(ids), col: U.pick(A.COLORS).hex }; }
      if (L === 2 || (L >= 4 && Math.random() < 0.5)) { const ids = U.shuffle(A.ALL).slice(0, k); return { kind: 'char', ans: ids[0], opts: U.shuffle(ids), rev: L === 5 }; }
      const o = U.shuffle(OBJ).slice(0, k);
      return { kind: 'emo', ans: o[0][0], name: o[0][1], opts: U.shuffle(o.map(x => x[0])), rev: L === 5 };
    },
    show(q, api) {
      const B = api.body;
      const draw = (v, sh) => q.kind === 'shape' ? I().shape(v, q.col, sh) : q.kind === 'char' ? `<span class="${sh ? 'sil' : ''}">${A.character(v, {}, 'happy')}</span>` : `<span class="${sh ? 'sil' : ''}">${I().emo(v)}</span>`;
      B.innerHTML = `<div class="shadow-wrap"><div class="obj ${q.rev ? 'is-shadow' : ''}">${draw(q.ans, q.rev)}</div>
        <div class="opts ${q.opts.length === 4 ? 'four' : 'three'}">${q.opts.map(v => `<button class="opt card" data-v="${v}">${draw(v, !q.rev)}</button>`).join('')}</div></div>`;
      api.prompt([q.rev ? 'Bu kimin gölgesi? Bul bakalım!' : 'Bunun gölgesi hangisi?']);
      B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (api.busy) return;
        if (b.dataset.v === q.ans) {
          b.innerHTML = draw(q.ans, false);
          b.classList.add('right');
          const nm = q.kind === 'char' ? AD.store.name(q.ans) : q.kind === 'emo' ? U.cap(q.name) : U.cap(AD.items.SHAPES.find(s => s.id === q.ans).tr);
          return api.ok([`Evet! ${nm}!`]);
        }
        if (api.wrong('golge', ['Şekline dikkatli bak. Kenarları aynı mı?'], b) >= 2) api.hint(`[data-v="${q.ans}"]`);
      });
    }
  });
})();
