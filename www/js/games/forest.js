// Fısıltı Ormanı: Mantar Toplama (sınıflama, büyük-küçük, sıralama, farklı olanı bulma) ve Saklambaç
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const MCOL = ['kirmizi', 'mavi', 'sari', 'mor', 'turuncu', 'pembe'];
  const hex = id => A.color(id).hex;

  const CATS = [
    { id: 'meyve', tr: 'meyve', items: [['🍎', 'elma'], ['🍌', 'muz'], ['🍓', 'çilek'], ['🍇', 'üzüm'], ['🍐', 'armut'], ['🍊', 'portakal']] },
    { id: 'hayvan', tr: 'hayvan', items: [['🐱', 'kedi'], ['🐶', 'köpek'], ['🐰', 'tavşan'], ['🐻', 'ayı'], ['🐼', 'panda'], ['🦊', 'tilki']] },
    { id: 'tasit', tr: 'taşıt', items: [['🚗', 'araba'], ['🚌', 'otobüs'], ['🚲', 'bisiklet'], ['✈️', 'uçak'], ['🚂', 'tren']] },
    { id: 'cicek', tr: 'çiçek', items: [['🌼', 'papatya'], ['🌻', 'ayçiçeği'], ['🌷', 'lale'], ['🌹', 'gül'], ['🌸', 'çiçek']] },
    { id: 'kiyafet', tr: 'kıyafet', items: [['👗', 'elbise'], ['👒', 'şapka'], ['👟', 'ayakkabı'], ['🧦', 'çorap'], ['👕', 'tişört']] }
  ];

  // ---------- Mantar Toplama ----------
  AD.games.mantar = () => AD.game.run({
    id: 'mantar', place: 'orman', cls: 'mush-game',
    makeQ(L, idx) {
      if (L === 1) {
        const [t, ...o] = U.shuffle(MCOL), n = 2 + U.rand(2), list = Array(n).fill(t);
        while (list.length < 6) list.push(U.pick(o.slice(0, 3)));
        return { type: 'collect', list: U.shuffle(list), target: t, n };
      }
      if (L === 2) return { type: 'sort', list: U.shuffle([['b', U.pick(MCOL)], ['b', U.pick(MCOL)], ['s', U.pick(MCOL)], ['s', U.pick(MCOL)]]) };
      if (L === 3) {
        const k = idx >= 3 ? 4 : 3, c = U.pick(MCOL);
        return { type: 'order', sizes: U.shuffle([0, 1, 2, 3].slice(0, k)), next: 0, k, c };
      }
      if (L === 4) {
        const [a, b] = U.shuffle(CATS);
        const three = U.shuffle(a.items).slice(0, 3), odd = U.pick(b.items);
        const list = U.shuffle(three.map(x => ({ e: x[0], tr: x[1], odd: false })).concat([{ e: odd[0], tr: odd[1], odd: true }]));
        return { type: 'odd', list, cat: a, ocat: b, oddName: odd[1], names: three.map(x => x[1]) };
      }
      const [c1, c2] = U.shuffle(MCOL);
      const bySize = Math.random() < 0.5;
      const list = U.shuffle([0, 1, 2, 3]).map(i => ({ odd: i === 0, c: i === 0 && !bySize ? c2 : c1, s: i === 0 && bySize ? 0 : 2 }));
      return { type: 'oddm', list, bySize };
    },
    show(q, api) {
      const B = api.body;
      if (q.type === 'collect') {
        B.innerHTML = `<div class="forest-row"><div class="ground">${q.list.map((c, i) => `<button class="mush" data-c="${c}" style="--s:${0.85 + (i % 3) * 0.12}">${I().mushroom(hex(c))}</button>`).join('')}</div>
          <div class="basket-wrap"><div class="basket-in"></div>${I().basket()}</div></div>`;
        let got = 0;
        const t = A.color(q.target);
        api.prompt([`${U.cap(t.tr)} mantarları topla!`, ...U.en(t.en)]);
        B.querySelectorAll('.mush').forEach(m => m.onclick = () => {
          if (api.busy || m.classList.contains('gone')) return;
          if (m.dataset.c === q.target) {
            got++;
            m.classList.add('gone');
            AD.sfx.plop();
            B.querySelector('.basket-in').insertAdjacentHTML('beforeend', `<span>${I().mushroom(hex(q.target))}</span>`);
            if (got >= q.n) return api.ok([`${U.cap(U.NUM_TR[got])} ${t.tr} mantar topladın!`]);
            AD.speech.say(U.NUM_TR[got]);
          } else if (api.wrong('renk', [`Bu ${A.color(m.dataset.c).tr} mantar. ${U.cap(t.tr)} olanları arıyoruz.`], m) >= 2) api.hint(`.mush[data-c="${q.target}"]:not(.gone)`);
        });
        return;
      }
      if (q.type === 'sort') {
        B.innerHTML = `<div class="sort-wrap">
          <div class="ground small">${q.list.map((m, i) => `<div class="mush drag ${m[0] === 'b' ? 'big' : 'small'}" data-k="${m[0]}" data-i="${i}">${I().mushroom(hex(m[1]))}</div>`).join('')}</div>
          <div class="bins"><div class="bin" data-drop="b">${I().basket('')}<span class="lbl">Büyükler</span></div><div class="bin box" data-drop="s"><span class="boxart">📦</span><span class="lbl">Küçükler</span></div></div>
        </div>`;
        let sel = null, left = q.list.length;
        api.prompt(['Büyük mantarları sepete, küçük mantarları kutuya koy!', 'Mantarı sürükle ya da önce mantara sonra yerine dokun.']);
        const put = (bin, m) => {
          if (api.busy) return false;
          if (bin.dataset.drop === m.dataset.k) {
            m.classList.add('placed', 'gone');
            AD.sfx.plop();
            bin.classList.add('got'); setTimeout(() => bin.classList.remove('got'), 400);
            left--; sel = null;
            if (!left) api.ok(['Hepsini doğru yere koydun!', ...U.en('big and small')]);
            else AD.speech.say(m.dataset.k === 'b' ? 'Büyük mantar!' : 'Küçük mantar!');
            return true;
          }
          if (api.wrong('boyut', [m.dataset.k === 'b' ? 'Bu mantar büyük. Büyükler sepete gidiyor.' : 'Bu mantar küçük. Küçükler kutuya gidiyor.'], bin) >= 2) api.hint(`.bin[data-drop="${m.dataset.k}"]`);
          return false;
        };
        B.querySelectorAll('.mush.drag').forEach(m => U.drag(m, {
          onDrop: (t) => put(t, m),
          onTap: () => { if (m.classList.contains('placed')) return; B.querySelectorAll('.mush').forEach(x => x.classList.remove('sel')); m.classList.add('sel'); sel = m; AD.sfx.tap(); }
        }));
        B.querySelectorAll('.bin').forEach(b => b.onclick = () => { if (sel) put(b, sel); });
        return;
      }
      if (q.type === 'order') {
        const SC = [0.55, 0.75, 0.95, 1.15];
        B.innerHTML = `<div class="order-wrap"><div class="ground">${q.sizes.map(s => `<button class="mush" data-s="${s}" style="--s:${SC[s]}">${I().mushroom(hex(q.c))}</button>`).join('')}</div>
          <div class="row-slots">${Array.from({ length: q.k }, (_, i) => `<span class="rslot" data-i="${i}"></span>`).join('')}</div></div>`;
        api.prompt(['Mantarları küçükten büyüğe diz!', 'Önce en küçüğüne dokun.']);
        B.querySelectorAll('.mush').forEach(m => m.onclick = () => {
          if (api.busy || m.classList.contains('gone')) return;
          const s = +m.dataset.s;
          if (s === q.next) {
            const slot = B.querySelectorAll('.rslot')[q.next];
            slot.innerHTML = `<span style="--s:${SC[s]}" class="ms">${I().mushroom(hex(q.c))}</span>`;
            m.classList.add('gone');
            AD.sfx.plop();
            q.next++;
            if (q.next >= q.k) return api.ok(['Küçükten büyüğe dizdin!', ...U.en('small, big')]);
            AD.speech.say(q.next === q.k - 1 ? 'Şimdi en büyüğü!' : 'Sıradaki biraz daha büyük.');
          } else if (api.wrong('sira', ['Hımm, kalanların en küçüğünü bulalım.'], m) >= 2) api.hint(`.mush[data-s="${q.next}"]`);
        });
        return;
      }
      if (q.type === 'odd') {
        B.innerHTML = `<div class="opts four">${q.list.map((x, i) => `<button class="opt card" data-i="${i}">${I().emo(x.e)}</button>`).join('')}</div>`;
        api.prompt(['Hangisi farklı?', 'Üçü birbirine benziyor, biri farklı.']);
        B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          const x = q.list[+b.dataset.i];
          if (x.odd) { b.classList.add('right'); return api.ok([`Evet! ${q.names.join(', ')}: bunlar ${q.cat.tr}.`, `${U.cap(q.oddName)} ise bir ${q.ocat.tr}.`], { delay: 4600 }); }
          if (api.wrong('farkli', [`${U.cap(x.tr)} bir ${q.cat.tr}. Hangisi ${q.cat.tr} değil?`], b) >= 2) api.hint(`.opt[data-i="${q.list.findIndex(y => y.odd)}"]`);
        });
        return;
      }
      // oddm: farklı mantar
      B.innerHTML = `<div class="opts four">${q.list.map((m, i) => `<button class="opt card mushcard" data-i="${i}" style="--s:${m.s ? 1 : 0.6}">${I().mushroom(hex(m.c))}</button>`).join('')}</div>`;
      api.prompt(['Mantarlara dikkatli bak. Hangisi farklı?']);
      B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (api.busy) return;
        if (q.list[+b.dataset.i].odd) return api.ok([q.bySize ? 'Evet! O daha küçük.' : 'Evet! Onun rengi farklı.']);
        if (api.wrong('farkli', [q.bySize ? 'Boylarına bakalım.' : 'Renklerine bakalım.'], b) >= 2) api.hint(`.opt[data-i="${q.list.findIndex(y => y.odd)}"]`);
      });
    }
  });

  // ---------- Saklambaç ----------
  AD.games.saklambac = () => AD.game.run({
    id: 'saklambac', place: 'orman', cls: 'hide-game',
    makeQ(L) {
      const spots = [0, 3, 4, 4, 5, 4][L];
      const nh = [0, 1, 1, 2, 3, 2][L];
      const pool = U.shuffle(A.ANIMALS.filter(a => a !== AD.store.state.companion));
      const hiders = pool.slice(0, nh);
      const at = U.shuffle(Array.from({ length: spots }, (_, i) => i)).slice(0, nh);
      return { spots, hiders, at, find: U.pick(hiders), shuffle: L === 5 };
    },
    show(q, api) {
      const B = api.body;
      const who = Array(q.spots).fill(null);
      q.hiders.forEach((h, i) => { who[q.at[i]] = h; });
      const pos = Array.from({ length: q.spots }, (_, i) => i);
      const left = i => 6 + (88 / q.spots) * (pos[i] + 0.5) - 44 / q.spots;
      B.innerHTML = `<div class="hide-wrap">${who.map((h, i) => `<button class="spot" data-i="${i}" style="left:${left(i)}%;width:${80 / q.spots}%">
          <span class="hider up">${h ? A.character(h, {}, 'joy') : ''}</span><span class="cover">${i % 2 ? I().bush() : I().tree()}</span></button>`).join('')}</div>`;
      const spots = B.querySelectorAll('.spot');
      const names = q.hiders.map(h => AD.store.name(h));
      api.prompt([`${names.join(' ve ')} saklanıyor. İyi bak!`]);
      let ready = false;
      api.later(() => {
        spots.forEach(s => s.querySelector('.hider').classList.remove('up'));
        AD.sfx.whoosh();
        if (q.shuffle) {
          api.later(() => {
            for (let k = 0; k < 2; k++) { const a = U.rand(q.spots), b = (a + 1 + U.rand(q.spots - 1)) % q.spots; [pos[a], pos[b]] = [pos[b], pos[a]]; }
            spots.forEach((s, i) => { s.style.left = left(i) + '%'; });
            AD.speech.say('Ağaçlar yer değiştiriyor! Gözünü ayırma.');
          }, 900);
        }
        api.later(() => { ready = true; api.prompt([`${AD.store.name(q.find)} nereye saklandı?`]); }, q.shuffle ? 3200 : 900);
      }, 3200);

      spots.forEach(s => s.onclick = () => {
        if (api.busy || !ready) return;
        const i = +s.dataset.i, h = who[i], hd = s.querySelector('.hider');
        hd.classList.add('up');
        if (h === q.find) {
          hd.innerHTML = A.character(h, {}, 'joy');
          AD.sfx.sparkle();
          return api.ok([`Buldun! Ce-ee! ${AD.store.name(h)} buradaymış!`, ...U.en('found you')]);
        }
        setTimeout(() => hd.classList.remove('up'), 1400);
        const msg = h ? [`Burada ${AD.store.name(h)} var! ${AD.store.name(q.find)} başka yerde.`] : ['Burası boş!'];
        if (api.wrong('bulma', msg, s) >= 2) {
          const k = who.indexOf(q.find);
          api.hint(`.spot[data-i="${k}"]`);
        }
      });
    }
  });
})();
