// Balo ve Dans Salonu: Balo Balonları, Prenses Diyor Ki, Dans Sırası
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const col = id => A.color(id);
  const cap = s => U.cap(s);

  // ---------- Balo Balonları ----------
  function balloonQ(L, idx) {
    const C = U.shuffle(A.COLORS);
    if (L === 1) return { type: 'one', balloons: U.shuffle(C.slice(0, 3).map(c => c.id)), target: C[0].id };
    if (L === 2) {
      const t = C[0].id, n = 2 + U.rand(2), list = Array(n).fill(t);
      while (list.length < 6) list.push(U.pick(C.slice(1, 4)).id);
      return { type: 'all', balloons: U.shuffle(list), target: t, n };
    }
    if (L === 3) {
      const t = C[0].id, n = 2 + U.rand(3), list = Array(n + 1 + U.rand(2)).fill(t);
      while (list.length < 8) list.push(U.pick(C.slice(1, 5)).id);
      return { type: 'count', balloons: U.shuffle(list), target: t, n };
    }
    if (L === 4) {
      const pat = U.pick(idx < 2 ? ['AB', 'AAB', 'ABB'] : ['ABC', 'AAB', 'ABB', 'AB']);
      const m = { A: C[0].id, B: C[1].id, C: C[2].id };
      const len = pat.length === 2 ? 5 : pat.length * 2 - 1 + (idx % 2);
      const seq = [];
      for (let i = 0; i < len + 1; i++) seq.push(m[pat[i % pat.length]]);
      const ans = seq.pop();
      return { type: 'pat', seq, ans, opts: U.shuffle([C[0].id, C[1].id, C[2].id]) };
    }
    const k = idx < 2 ? 2 : 3;
    const pickd = C.slice(0, 5).map(c => c.id);
    return { type: 'order', balloons: U.shuffle(pickd), order: pickd.slice(0, k), step: 0 };
  }

  function balloonSay(q) {
    const t = q.target && col(q.target);
    if (q.type === 'one') return [`${cap(t.tr)} balonu patlat!`, ...U.en(t.en)];
    if (q.type === 'all') return [`${cap(t.tr)} balonların hepsini patlat!`];
    if (q.type === 'count') return [`${cap(U.NUM_TR[q.n])} tane ${t.tr} balon patlat!`];
    if (q.type === 'pat') return [`Örüntüye bak: ${q.seq.map(id => col(id).tr).join(', ')}...`, 'Sırada hangi renk var?'];
    const names = q.order.map(id => col(id).tr);
    if (names.length === 2) return [`Önce ${names[0]} balonu, sonra ${names[1]} balonu patlat!`];
    return [`Önce ${names[0]}, sonra ${names[1]}, en son ${names[2]} balonu patlat!`];
  }

  AD.games.balon = () => AD.game.run({
    id: 'balon', place: 'saray', cls: 'balloon-game',
    makeQ: balloonQ,
    show(q, api) {
      if (q.type === 'pat') {
        api.body.innerHTML = `<div class="pat-row">${q.seq.map(id => `<span class="pb">${I().balloon(col(id).hex)}</span>`).join('')}<span class="pb q">?</span></div>
          <div class="opts">${q.opts.map(id => `<button class="opt round" data-c="${id}">${I().balloon(col(id).hex)}</button>`).join('')}</div>`;
        api.body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (b.dataset.c === q.ans) {
            api.body.querySelector('.pb.q').innerHTML = I().balloon(col(q.ans).hex);
            api.body.querySelector('.pb.q').classList.remove('q');
            api.ok([cap(col(q.ans).tr) + '!', ...U.en(col(q.ans).en), 'Örüntüyü tamamladın!']);
          } else {
            if (api.wrong('oruntu', ['Hımm, örüntüye bir daha bakalım.', q.seq.map(id => col(id).tr).join(', ')], b) >= 2) api.hint(`[data-c="${q.ans}"]`);
          }
        });
        api.prompt(balloonSay(q));
        return;
      }
      api.body.innerHTML = `<div class="balloons">${q.balloons.map((id, i) => `<button class="bal" data-c="${id}" style="--d:${(i % 4) * 0.35}s;--y:${(i * 37) % 9}vmin">${I().balloon(col(id).hex)}</button>`).join('')}</div>`;
      let popped = 0;
      api.body.querySelectorAll('.bal').forEach(b => b.onclick = () => {
        if (api.busy || b.classList.contains('popped')) return;
        const c = b.dataset.c;
        const want = q.type === 'order' ? q.order[q.step] : q.target;
        if (c === want) {
          b.classList.add('popped');
          AD.sfx.pop();
          popped++;
          if (q.type === 'one') return api.ok([cap(col(c).tr) + '!', ...U.en(col(c).en)]);
          if (q.type === 'order') {
            q.step++;
            if (q.step >= q.order.length) return api.ok(['Sırayı hiç karıştırmadın!']);
            AD.speech.say(col(q.order[q.step - 1]).tr + '!');
            return;
          }
          const goal = q.type === 'count' ? q.n : q.n;
          AD.speech.say(U.NUM_TR[popped]);
          if (popped >= goal) {
            const left = api.body.querySelectorAll(`.bal[data-c="${c}"]:not(.popped)`).length;
            if (q.type === 'all' && left) return;
            api.ok([`${cap(U.NUM_TR[popped])} tane ${col(c).tr} balon!`, ...U.en(col(c).en)]);
          }
        } else {
          const msg = q.type === 'order'
            ? ['Sıraya bir daha bakalım.', ...balloonSay(q)]
            : [`Bu ${col(c).tr}.`, q.type === 'count' ? `${cap(col(q.target).tr)} balonları arıyoruz.` : `${cap(col(q.target).tr)} balonu bulalım.`];
          if (api.wrong(q.type === 'order' ? 'sira' : 'renk', msg, b) >= 2) api.hint(`.bal[data-c="${want}"]:not(.popped)`);
        }
      });
      api.prompt(balloonSay(q));
    }
  });

  // ---------- Prenses Diyor Ki ----------
  const ACTS = [
    { id: 'eller', tr: 'ellerini kaldır', en: 'hands up', e: '🙌' },
    { id: 'zipla', tr: 'zıpla', en: 'jump', e: '🐸' },
    { id: 'alkis', tr: 'alkış yap', en: 'clap your hands', e: '👏' },
    { id: 'don', tr: 'kendi etrafında dön', en: 'turn around', e: '🌀' },
    { id: 'burun', tr: 'burnuna dokun', en: 'touch your nose', e: '👃' },
    { id: 'kafa', tr: 'başına dokun', en: 'touch your head', e: '🙆' },
    { id: 'salla', tr: 'el salla', en: 'wave', e: '👋' },
    { id: 'tek', tr: 'tek ayağının üstünde dur', en: 'stand on one foot', e: '🦩' }
  ];
  function princessId() { const c = AD.store.state.companion; return c === 'gul' ? 'lale' : 'gul'; }

  AD.games.simon = () => AD.game.run({
    id: 'simon', place: 'saray', cls: 'simon-game',
    makeQ(L, idx) {
      const a = U.shuffle(ACTS);
      const trickP = L === 1 ? 0 : L === 2 ? (idx >= 2 ? 0.3 : 0) : 0.35;
      return { acts: L === 4 ? a.slice(0, 2) : a.slice(0, 1), says: !(Math.random() < trickP), en: L === 5, trickOn: L >= 2 };
    },
    show(q, api) {
      const p = princessId();
      api.body.innerHTML = `<div class="simon">
        <div class="sp-left"><div class="bubble2">${q.acts.map(a => `<span class="big-emo">${a.e}</span>`).join('<span class="arrow">➜</span>')}</div>
          <div class="who">${A.character(p, {}, 'happy')}</div></div>
        <div class="sp-right">
          <button class="bigbtn yes" disabled aria-label="Yaptım">✔</button>
          ${q.trickOn ? '<button class="bigbtn no" disabled aria-label="Durdum">✋</button>' : ''}
        </div></div>`;
      const nm = AD.store.name(p);
      let parts = [];
      if (api.idx === 0) parts.push(q.trickOn ? `${nm} komut veriyor. Sadece "Prenses diyor ki" dersem yap! Demezsem dur ve el işaretine dokun.` : `${nm} komut veriyor. Hareketi yap, sonra yeşil düğmeye dokun!`);
      if (q.en) {
        const t = q.acts[0].en;
        AD.store.word(t);
        parts.push({ t: (q.says ? 'Princess says, ' : '') + t + '!', lang: 'en-US' });
        if (api.idx === 0) parts.push(`Bu, ${q.acts[0].tr} demek.`);
      } else {
        const t = q.acts.length > 1 ? `önce ${q.acts[0].tr}, sonra ${q.acts[1].tr}!` : q.acts[0].tr + '!';
        parts.push((q.says ? 'Prenses diyor ki: ' : '') + U.cap(t));
      }
      api.prompt(parts);
      api.later(() => api.body.querySelectorAll('.bigbtn').forEach(b => { b.disabled = false; b.classList.add('ready'); }), 2200 + (api.idx === 0 ? 3500 : 0));
      const yes = api.body.querySelector('.yes'), no = api.body.querySelector('.no');
      yes.onclick = () => {
        if (api.busy) return;
        if (q.says) return api.ok([U.pick(['Harika hareket!', 'Süper yaptın!', 'Ne güzel dans ediyorsun!'])]);
        if (api.wrong('dikkat', ['Dikkat! Bu sefer "Prenses diyor ki" demedim. Durmalıydık.', 'Şimdi el işaretine dokun.'], yes) >= 2) api.hint('.no');
      };
      if (no) no.onclick = () => {
        if (api.busy) return;
        if (!q.says) return api.ok(['Çok dikkatlisin! Prenses demedi, sen de durdun!']);
        if (api.wrong('dinleme', ['Prenses diyor ki dedim! Hadi hareketi yapalım, sonra yeşil düğmeye dokun.'], no) >= 2) api.hint('.yes');
      };
    }
  });

  // ---------- Dans Sırası ----------
  const MOVES = [
    { id: 'zipla', tr: 'zıpla', e: '🐸' }, { id: 'don', tr: 'dön', e: '🌀' }, { id: 'sag', tr: 'sağa eğil', e: '👉' },
    { id: 'sol', tr: 'sola eğil', e: '👈' }, { id: 'alkis', tr: 'alkış', e: '👏' }, { id: 'egil', tr: 'reverans', e: '👑' }
  ];
  const mv = id => MOVES.find(m => m.id === id);

  AD.games.dans = () => AD.game.run({
    id: 'dans', place: 'saray', cls: 'dance-game',
    makeQ(L) {
      const n = [0, 2, 3, 3, 4, 5][L];
      const pool = L <= 2 ? MOVES.slice(0, 4) : MOVES;
      const seq = [];
      while (seq.length < n) { const m = U.pick(pool).id; if (m !== seq[seq.length - 1]) seq.push(m); }
      return { seq, pool: pool.map(m => m.id), step: 0, fast: L >= 3 };
    },
    show(q, api) {
      api.body.innerHTML = `<div class="dance">
        <div class="slots">${q.seq.map((_, i) => `<span class="slot" data-i="${i}"></span>`).join('')}</div>
        <div class="dance-mid"><div class="dancer">${A.me('joy')}</div></div>
        <div class="opts moves">${q.pool.map(id => `<button class="opt card move" data-m="${id}"><span class="big-emo">${mv(id).e}</span><span class="lbl">${U.cap(mv(id).tr)}</span></button>`).join('')}</div>
      </div>`;
      const dancer = api.body.querySelector('.dancer');
      const slots = api.body.querySelectorAll('.slot');
      let demo = true;
      const anim = id => { dancer.className = 'dancer'; void dancer.offsetWidth; dancer.classList.add('mv-' + id); };

      function play() {
        demo = true;
        slots.forEach(s => { s.innerHTML = ''; s.classList.remove('on', 'done'); });
        const gap = q.fast ? 1100 : 1500;
        q.seq.forEach((id, i) => api.later(() => {
          anim(id);
          AD.sfx.bell(i % 6);
          slots[i].innerHTML = `<span class="big-emo">${mv(id).e}</span>`;
          slots[i].classList.add('on');
          AD.speech.say(U.cap(mv(id).tr) + '!');
        }, 1600 + i * gap));
        api.later(() => {
          slots.forEach(s => { s.innerHTML = '?'; s.classList.remove('on'); });
          q.step = 0;
          demo = false;
          api.prompt(['Şimdi sen! Aynı sırayla dokun.']);
        }, 1600 + q.seq.length * gap + 600);
      }
      api.prompt([api.idx === 0 ? 'Dansımı izle ve sırayı aklında tut!' : 'İyi izle!']);
      play();

      api.body.querySelectorAll('.move').forEach(b => b.onclick = () => {
        if (api.busy || demo) return;
        const id = b.dataset.m;
        anim(id);
        if (id === q.seq[q.step]) {
          AD.sfx.bell(q.step % 6);
          slots[q.step].innerHTML = `<span class="big-emo">${mv(id).e}</span>`;
          slots[q.step].classList.add('done');
          q.step++;
          if (q.step >= q.seq.length) return api.ok(['Harika bir dans!', ...U.en('dance')]);
          AD.speech.say(U.cap(mv(id).tr) + '!');
        } else {
          const n = api.wrong('sira', ['Hımm, sıradaki hareket bu değildi.'], b);
          if (n >= 2) { AD.speech.say(['Dansı bir daha izleyelim.'], { queue: true }); play(); }
        }
      });
    }
  });
})();
