// Bulut Sarayı: Nokta Birleştirme, Boyama (ve simetri), Çizgi Takibi, Şekiller
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const N = n => U.NUM_TR[n];

  // ---------- Nokta Birleştirme ----------
  function norm(pts) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = 80 / Math.max(x1 - x0, y1 - y0);
    const ox = 50 - (x0 + x1) / 2 * s, oy = 50 - (y0 + y1) / 2 * s;
    return pts.map(p => [+(p[0] * s + ox).toFixed(1), +(p[1] * s + oy).toFixed(1)]);
  }
  const FIG = {
    yildiz5: { tr: 'yıldız', en: 'star', col: '#ffd23f', pts: () => Array.from({ length: 5 }, (_, k) => { const a = (-90 + k * 144) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }), star: true },
    ev: { tr: 'ev', en: 'house', col: '#ff9cc6', pts: () => [[20, 90], [20, 45], [50, 15], [80, 45], [80, 90]] },
    tac: { tr: 'taç', en: 'crown', col: '#ffcf3f', pts: () => [[10, 85], [10, 30], [30, 55], [50, 18], [70, 55], [90, 30], [90, 85]] },
    kalp: { tr: 'kalp', en: 'heart', col: '#ff5f9e', pts: n => Array.from({ length: n }, (_, k) => { const t = 2 * Math.PI * k / n; return [16 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; }) },
    cicek: { tr: 'çiçek', en: 'flower', col: '#b57cff', pts: n => Array.from({ length: n }, (_, k) => { const t = 2 * Math.PI * k / n - Math.PI / 2, r = 1 + 0.32 * Math.cos(5 * (t + Math.PI / 2)); return [r * Math.cos(t), r * Math.sin(t)]; }) },
    yildiz: { tr: 'yıldız', en: 'star', col: '#ffd23f', pts: n => {
      const v = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.45 : 1; return [r * Math.cos(a), r * Math.sin(a)]; });
      if (n <= 10) return v;
      const out = [];
      v.forEach((p, k) => { const q = v[(k + 1) % 10]; out.push(p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]); });
      return out;
    } }
  };
  function figure(L, idx) {
    const opts = [null, [['yildiz5', 5], ['ev', 5]], [['tac', 7], ['kalp', 8]], [['yildiz', 10], ['cicek', 10], ['kalp', 10]], [['cicek', 15], ['kalp', 14], ['kalp', 16]], [['cicek', 20], ['kalp', 20], ['yildiz', 20]]][L];
    const [id, n] = opts[idx % opts.length];
    return { id, n, pts: norm(FIG[id].pts(n)), next: 0 };
  }

  AD.games.nokta = () => AD.game.run({
    id: 'nokta', place: 'bulut', cls: 'dots-game',
    round: L => (L >= 4 ? 3 : L === 3 ? 4 : 5),
    makeQ: (L, idx) => figure(L, idx),
    show(q, api) {
      const f = FIG[q.id];
      const P = q.pts;
      api.body.innerHTML = `<div class="paper"><svg class="dotsvg" viewBox="-4 -4 108 108">
        <polygon class="fill" points="${P.map(p => p.join(',')).join(' ')}" fill="${f.col}" opacity="0" ${f.star ? 'fill-rule="nonzero"' : ''}/>
        <polyline class="line" points="" fill="none" stroke="#e2558e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
        ${P.map((p, i) => `<g class="dot" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="transparent"/><circle class="d" cx="${p[0]}" cy="${p[1]}" r="2.6"/><text x="${p[0] + (p[0] < 50 ? -4 : 4)}" y="${p[1] + (p[1] < 50 ? -3.5 : 6.5)}" text-anchor="middle">${i + 1}</text></g>`).join('')}
      </svg></div>`;
      const line = api.body.querySelector('.line');
      const drawn = [];
      const mark = () => api.body.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('nx', i === q.next));
      mark();
      api.prompt([api.idx === 0 ? 'Noktaları sırayla birleştir! Bir numaradan başla.' : 'Bir numaradan başla!']);
      api.body.querySelectorAll('.dot').forEach(d => d.onclick = () => {
        if (api.busy) return;
        const i = +d.dataset.i;
        if (i === q.next) {
          drawn.push(P[i].join(','));
          line.setAttribute('points', drawn.join(' '));
          d.classList.add('done');
          AD.sfx.bell(i % 6);
          q.next++;
          if (q.next >= P.length) {
            drawn.push(P[0].join(','));
            line.setAttribute('points', drawn.join(' '));
            api.body.querySelector('.fill').setAttribute('opacity', '0.85');
            api.body.querySelector('.paper').classList.add('reveal');
            return api.ok([`Bir ${f.tr} çıktı!`, ...U.en(f.en)], { delay: 3200 });
          }
          AD.speech.say(N(i + 1));
          mark();
        } else if (i > q.next) {
          if (api.wrong('rakam', [`Bu ${N(i + 1)}. Sıradaki ${N(q.next + 1)}.`], d, `${q.next + 1} yerine ${i + 1}`) >= 2) d.closest('svg').classList.add('help');
        }
      });
    }
  });

  // ---------- Boyama ----------
  const PALETTE = [
    ['pembe', '#ff7eb6'], ['kirmizi', '#ef3b4b'], ['turuncu', '#fb923c'], ['sari', '#facc15'],
    ['yesil', '#22c55e'], ['mavi', '#3b82f6'], ['mor', '#9b5cf6'], ['kahve', '#9c6a45'], ['beyaz', '#ffffff']
  ];
  const PNAME = { kahve: ['kahverengi', 'brown'], beyaz: ['beyaz', 'white'] };
  const pname = id => PNAME[id] || [A.color(id).tr, A.color(id).en];

  const PAGES = {
    kelebek: {
      tr: 'kelebek', en: 'butterfly',
      regions: [
        ['wTL', 'M188 120 C120 20 40 40 60 120 C70 150 140 150 188 140Z'], ['wTR', 'M212 120 C280 20 360 40 340 120 C330 150 260 150 212 140Z'],
        ['wBL', 'M188 150 C130 160 80 210 120 250 C150 270 180 220 190 180Z'], ['wBR', 'M212 150 C270 160 320 210 280 250 C250 270 220 220 210 180Z'],
        ['sTL', 'M110 77 A18 18 0 1 0 110.1 77Z'], ['sTR', 'M290 77 A18 18 0 1 0 290.1 77Z'],
        ['sBL', 'M140 203 A12 12 0 1 0 140.1 203Z'], ['sBR', 'M260 203 A12 12 0 1 0 260.1 203Z'],
        ['body', 'M200 80 C214 80 212 220 200 222 C188 220 186 80 200 80Z'], ['head', 'M200 56 A16 16 0 1 0 200.1 56Z']
      ],
      deco: '<path d="M194 60 Q180 30 168 26 M206 60 Q220 30 232 26" fill="none" stroke="#5a3557" stroke-width="3" stroke-linecap="round"/><circle cx="168" cy="26" r="4" fill="#5a3557"/><circle cx="232" cy="26" r="4" fill="#5a3557"/>',
      pairs: { wTL: 'wTR', wBL: 'wBR', sTL: 'sTR', sBL: 'sBR' }
    },
    cicek: {
      tr: 'çiçek', en: 'flower',
      regions: [
        ['pot', 'M150 232 L250 232 L236 296 L164 296Z'], ['stem', 'M195 130 L205 130 L205 234 L195 234Z'],
        ['leafL', 'M198 200 Q150 166 138 198 Q168 222 198 206Z'], ['leafR', 'M202 182 Q252 148 264 180 Q232 202 202 188Z'],
        ...Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3, x = 200 + 42 * Math.cos(a), y = 100 + 42 * Math.sin(a); return ['p' + i, `M${x.toFixed(1)} ${(y - 28).toFixed(1)} A28 28 0 1 0 ${(x + 0.1).toFixed(1)} ${(y - 28).toFixed(1)}Z`]; }),
        ['center', 'M200 78 A22 22 0 1 0 200.1 78Z']
      ],
      deco: ''
    },
    kale: {
      tr: 'kale', en: 'castle',
      regions: [
        ['towerL', 'M70 90 L130 90 L130 280 L70 280Z'], ['towerR', 'M270 90 L330 90 L330 280 L270 280Z'], ['wall', 'M128 130 L272 130 L272 280 L128 280Z'],
        ['roofL', 'M62 92 L100 28 L138 92Z'], ['roofR', 'M262 92 L300 28 L338 92Z'], ['roofM', 'M150 132 L200 66 L250 132Z'],
        ['door', 'M178 280 L178 228 Q200 200 222 228 L222 280Z'], ['winL', 'M100 128 A12 12 0 1 0 100.1 128Z'], ['winR', 'M300 128 A12 12 0 1 0 300.1 128Z'],
        ['flagL', 'M100 28 L100 6 L126 14 L100 22Z'], ['flagR', 'M300 28 L300 6 L326 14 L300 22Z']
      ],
      deco: '<path d="M60 282 L340 282" stroke="#5a3557" stroke-width="3"/>'
    },
    balik: {
      tr: 'balık', en: 'fish',
      regions: [
        ['tail', 'M296 150 L380 88 L368 150 L380 212Z'], ['finT', 'M150 78 Q200 18 252 82Z'], ['finB', 'M176 222 Q200 274 234 218Z'],
        ['body', 'M70 150 A120 80 0 1 0 310 150 A120 80 0 1 0 70 150Z'],
        ['st1', 'M170 76 Q192 150 170 224 Q184 230 196 228 Q216 150 196 72Z'], ['st2', 'M224 80 Q244 150 224 220 Q236 222 246 218 Q262 150 246 84Z'],
        ['eye', 'M110 116 A14 14 0 1 0 110.1 116Z'], ['bub1', 'M46 48 A12 12 0 1 0 46.1 48Z'], ['bub2', 'M70 22 A8 8 0 1 0 70.1 22Z']
      ],
      deco: '<circle cx="106" cy="132" r="5" fill="#2a1830"/><path d="M84 168 Q96 178 108 170" fill="none" stroke="#5a3557" stroke-width="3" stroke-linecap="round"/>'
    }
  };

  function pageSVG(pg, fills) {
    return `<svg class="color-svg" viewBox="0 0 400 300">${pg.regions.map(([id, d]) => `<path class="rg" data-r="${id}" d="${d}" fill="${fills[id] || '#ffffff'}" stroke="#5a3557" stroke-width="3" stroke-linejoin="round"/>`).join('')}${pg.deco}</svg>`;
  }

  AD.games.boyama = function () {
    const U2 = U;
    AD.app.inGame = false;
    const opts = Object.keys(PAGES).map(k => ({ k, sym: false })).concat([{ k: 'kelebek', sym: true }]);
    const root = U2.render(`<section class="screen game pick-page">
      <div class="bg">${AD.scenes.scene('bulut')}</div>
      ${U2.topbar({ back: 'place', backIcon: `<span class="bk-bld">${AD.scenes.building('bulut')}</span>`, sound: true })}
      <div class="gbody"><div class="pages">${opts.map((o, i) => `<button class="pagecard ${o.sym ? 'sym' : ''}" data-i="${i}">${pageSVG(PAGES[o.k], o.sym ? symFills(o.k) : {})}${o.sym ? '<span class="tag">🪞</span>' : ''}</button>`).join('')}</div></div>
    </section>`);
    U2.bindTop(root, () => AD.app.go(() => AD.place('bulut')));
    U2.prompt(['Hangi resmi boyamak istersin?', 'Aynalı kelebekte, iki kanat aynı renk olmalı!']);
    root.querySelectorAll('.pagecard').forEach(b => b.onclick = () => { AD.sfx.tap(); const o = opts[+b.dataset.i]; AD.app.go(() => colorPage(o.k, o.sym)); });
  };

  let symCache = {};
  function symFills(k) {
    if (symCache[k]) return symCache[k];
    const pg = PAGES[k], f = {};
    Object.values(pg.pairs).forEach(r => { f[r] = U.pick(PALETTE.slice(0, 7))[1]; });
    symCache[k] = f;
    return f;
  }

  function colorPage(k, sym) {
    const pg = PAGES[k];
    const fills = sym ? Object.assign({}, symFills(k)) : {};
    let cur = PALETTE[0];
    AD.app.inGame = true;
    const root = U.render(`<section class="screen game color-game">
      <div class="bg">${AD.scenes.scene('bulut')}</div>
      ${U.topbar({ back: 'place', backIcon: `<span class="bk-bld">${AD.scenes.building('bulut')}</span>`, sound: true })}
      <div class="gbody"><div class="easel"><div class="canvas">${pageSVG(pg, fills)}</div>
        <div class="palette">${PALETTE.map(([id, h]) => `<button class="pc ${id === cur[0] ? 'on' : ''}" data-c="${id}" style="--c:${h}" aria-label="${pname(id)[0]}"></button>`).join('')}</div></div></div>
    </section>`);
    U.bindTop(root, () => { AD.app.inGame = false; AD.app.go(() => AD.place('bulut')); });
    const rev = sym ? Object.fromEntries(Object.entries(pg.pairs).map(([a, b]) => [b, a])) : {};
    if (sym) root.querySelectorAll('.rg').forEach(p => { if (rev[p.dataset.r]) p.classList.add('locked'); });
    U.prompt(sym ? ['Sağ kanat boyanmış. Sol kanadı aynı renklerle boya!'] : [`Bir ${pg.tr} boyayalım! Önce bir renk seç, sonra resme dokun.`]);
    root.querySelectorAll('.pc').forEach(b => b.onclick = () => {
      cur = PALETTE.find(p => p[0] === b.dataset.c);
      root.querySelectorAll('.pc').forEach(x => x.classList.toggle('on', x === b));
      AD.sfx.tap();
      const nm = pname(cur[0]);
      AD.speech.say([U.cap(nm[0]) + '!', ...U.en(nm[1])]);
    });
    let done = false;
    root.querySelectorAll('.rg').forEach(p => p.addEventListener('click', () => {
      if (done || p.classList.contains('locked')) return;
      fills[p.dataset.r] = cur[1];
      p.setAttribute('fill', cur[1]);
      AD.sfx.sparkle();
      check();
    }));
    function check() {
      const need = pg.regions.map(r => r[0]);
      if (!need.every(id => fills[id] && fills[id] !== '#ffffff')) return;
      if (sym) {
        const bad = Object.entries(pg.pairs).filter(([a, b]) => fills[a] !== fills[b]);
        if (bad.length) {
          bad.forEach(([a]) => { const el = root.querySelector(`[data-r="${a}"]`); el.classList.remove('blink'); void el.getBBox(); el.classList.add('blink'); });
          AD.sfx.soft();
          AD.speech.say('Neredeyse! Yanıp sönen parçanın rengi karşısındakinin aynısı olmalı.');
          return;
        }
      }
      done = true;
      root.querySelector('.canvas').classList.add('reveal');
      AD.speech.say([sym ? 'İki kanat da aynı! Simetrik bir kelebek!' : `Ne güzel renkler seçtin! Harika bir ${pg.tr}!`, ...U.en(pg.en)]);
      setTimeout(() => AD.game.reward('boyama', 0, () => colorPage(k, sym), () => AD.place('bulut'), true), 2800);
    }
  }

  // ---------- Çizgi Takibi ----------
  const GLYPHS = {
    1: 'M35 25 L55 10 L55 90', 2: 'M25 30 Q30 8 52 8 Q78 10 75 35 Q70 55 25 90 L80 90', 3: 'M25 18 Q50 0 72 20 Q80 42 50 48 Q82 52 75 78 Q55 100 25 82',
    4: 'M65 90 L65 10 L20 65 L82 65', 5: 'M75 10 L32 10 L28 45 Q55 35 72 52 Q82 75 60 88 Q40 96 24 84', 6: 'M70 14 Q40 6 30 40 Q22 80 50 90 Q78 92 76 66 Q72 44 48 46 Q32 48 28 64',
    7: 'M22 12 L80 12 L42 92', 8: 'M50 48 Q22 40 28 22 Q36 6 50 8 Q66 6 72 22 Q78 40 50 48 Q20 56 24 76 Q30 94 50 92 Q72 94 76 76 Q80 56 50 48', 9: 'M72 36 Q70 10 48 10 Q26 12 26 34 Q28 56 52 54 Q70 52 72 36 L68 90',
    A: 'M15 92 L50 8 L85 92 M30 60 L70 60', S: 'M76 20 Q60 6 42 10 Q20 16 26 36 Q32 50 52 52 Q76 56 74 76 Q70 94 46 92 Q30 90 22 80',
    U: 'M22 10 L22 62 Q24 92 50 92 Q76 92 78 62 L78 10', D: 'M25 10 L25 90 M25 10 Q90 12 88 50 Q86 88 25 90', E: 'M75 10 L25 10 L25 90 L75 90 M25 50 L65 50'
  };
  const LETTER = { A: 'a', S: 'se', U: 'u', D: 'de', E: 'e' };

  AD.games.cizgi = () => AD.game.run({
    id: 'cizgi', place: 'bulut', cls: 'trace-game', fixedLevel: 1,
    makeQ(L, idx, st) {
      const used = st.prev.map(p => p.g);
      const pool = (idx % 2 ? ['A', 'S', 'U', 'D', 'E'] : ['1', '2', '3', '4', '5', '6', '7', '8', '9']).filter(g => !used.includes(g));
      return { g: U.pick(pool) };
    },
    show(q, api) {
      const d = GLYPHS[q.g];
      const isNum = /\d/.test(q.g);
      api.body.innerHTML = `<div class="paper trace"><svg class="tsvg" viewBox="0 0 100 100">
        <path class="guide-w" d="${d}"/><path class="guide" d="${d}"/><path class="dash" d="${d}"/>
        <circle class="start" r="5"/><polyline class="ink" points=""/></svg></div>`;
      const svg = api.body.querySelector('.tsvg'), path = api.body.querySelector('.dash'), ink = api.body.querySelector('.ink');
      const len = path.getTotalLength();
      const samples = [];
      for (let l = 0; l <= len; l += 3) { const p = path.getPointAtLength(l); samples.push([p.x, p.y]); }
      const start = path.getPointAtLength(0);
      const sc = api.body.querySelector('.start');
      sc.setAttribute('cx', start.x); sc.setAttribute('cy', start.y);
      const hit = new Set();
      let pts = [], down = false;
      const toSvg = e => { const m = svg.getScreenCTM().inverse(); const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const r = p.matrixTransform(m); return [r.x, r.y]; };
      const touch = ([x, y]) => samples.forEach((s, i) => { if (Math.hypot(s[0] - x, s[1] - y) < 9) hit.add(i); });
      svg.addEventListener('pointerdown', e => { if (api.busy) return; down = true; svg.setPointerCapture(e.pointerId); const p = toSvg(e); pts.push(p); touch(p); ink.setAttribute('points', pts.map(a => a.join(',')).join(' ')); });
      svg.addEventListener('pointermove', e => {
        if (!down || api.busy) return;
        const p = toSvg(e); pts.push(p); touch(p);
        ink.setAttribute('points', pts.map(a => a.join(',')).join(' '));
        if (hit.size / samples.length > 0.86) {
          down = false;
          api.body.querySelector('.paper').classList.add('reveal');
          api.ok(isNum ? [`${U.cap(N(+q.g))}! Çok güzel yazdın!`, ...U.en(U.NUM_EN[+q.g])] : [`${q.g} harfi! Çok güzel yazdın!`]);
        }
      });
      svg.addEventListener('pointerup', () => { down = false; });
      const nm = isNum ? `${N(+q.g)} rakamını` : `${LETTER[q.g]} harfini`;
      api.prompt([`Yeşil noktadan başla ve noktalı çizginin üstünden giderek ${nm} yaz!`]);
      api.later(() => { if (!api.busy && hit.size / samples.length < 0.3) api.body.querySelector('.paper').classList.add('help'); }, 15000);
    }
  });

  // ---------- Şekiller ----------
  const SH = () => AD.items.SHAPES;
  const shp = id => SH().find(s => s.id === id);
  const RB = [['#ff5a5a', 'kırmızı', 'red'], ['#ffa040', 'turuncu', 'orange'], ['#ffd84a', 'sarı', 'yellow'], ['#5ccc77', 'yeşil', 'green'], ['#4fa8ff', 'mavi', 'blue'], ['#a678ff', 'mor', 'purple']];
  const POS = [['ust', 'kutunun üstüne', 'on'], ['alt', 'kutunun altına', 'under'], ['ic', 'kutunun içine', 'in'], ['yan', 'kutunun yanına', 'next to']];

  AD.games.sekil = () => AD.game.run({
    id: 'sekil', place: 'bulut', cls: 'shape-game',
    makeQ(L, idx) {
      const ids = U.shuffle(SH().map(s => s.id));
      const cols = U.shuffle(A.COLORS);
      if (L === 1) return { type: 'find', opts: ids.slice(0, 3).map((id, i) => [id, cols[i].hex]), target: ids[0] };
      if (L === 2) return { type: 'shadow', obj: [ids[0], cols[0].hex], opts: U.shuffle(ids.slice(0, 3)) };
      if (L === 3) return { type: 'pos', where: U.pick(POS) };
      if (L === 4) return { type: 'rainbow', miss: 1 + U.rand(5), opts: null };
      const pats = [['A', 'B'], ['A', 'A', 'B'], ['A', 'B', 'C']];
      const pat = U.pick(pats), m = { A: [ids[0], cols[0].hex], B: [ids[1], cols[1].hex], C: [ids[2], cols[2].hex] };
      const seq = [];
      for (let i = 0; i < pat.length * 2 + 1; i++) seq.push(m[pat[i % pat.length]]);
      const ans = seq.pop();
      return { type: 'spat', seq, ans, opts: U.shuffle([m.A, m.B, m.C]) };
    },
    show(q, api) {
      const B = api.body;
      if (q.type === 'find') {
        B.innerHTML = `<div class="opts three">${q.opts.map(([id, h]) => `<button class="opt card" data-s="${id}">${I().shape(id, h)}</button>`).join('')}</div>`;
        const t = shp(q.target);
        api.prompt([`${U.cap(t.tr)} şeklini bul!`]);
        B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (b.dataset.s === q.target) return api.ok([`${U.cap(t.tr)}!`, ...U.en(t.en)]);
          if (api.wrong('sekil', [`Bu bir ${shp(b.dataset.s).tr}. ${U.cap(t.tr)} arıyoruz.`], b) >= 2) api.hint(`[data-s="${q.target}"]`);
        });
        return;
      }
      if (q.type === 'shadow') {
        B.innerHTML = `<div class="shadow-wrap"><div class="obj">${I().shape(q.obj[0], q.obj[1])}</div><div class="opts three">${q.opts.map(id => `<button class="opt card" data-s="${id}">${I().shape(id, '#000', true)}</button>`).join('')}</div></div>`;
        api.prompt(['Bu şeklin gölgesi hangisi?']);
        B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (b.dataset.s === q.obj[0]) { b.innerHTML = I().shape(q.obj[0], q.obj[1]); return api.ok([`Evet! ${U.cap(shp(q.obj[0]).tr)}!`, ...U.en(shp(q.obj[0]).en)]); }
          if (api.wrong('golge', ['Gölgenin şekline dikkatli bak.'], b) >= 2) api.hint(`[data-s="${q.obj[0]}"]`);
        });
        return;
      }
      if (q.type === 'pos') {
        B.innerHTML = `<div class="posbox">
          <button class="zone z-ust" data-z="ust"></button><button class="zone z-yan" data-z="yan"></button>
          <div class="box"><button class="zone z-ic" data-z="ic"></button></div><button class="zone z-alt" data-z="alt"></button>
          <div class="heart-src">${I().shape('kalp', '#ff5f9e')}</div></div>`;
        api.prompt([`Kalbi ${q.where[1]} koy!`, 'Doğru yere dokun.']);
        B.querySelectorAll('.zone').forEach(z => z.onclick = e => {
          e.stopPropagation();
          if (api.busy) return;
          if (z.dataset.z === q.where[0]) {
            z.innerHTML = I().shape('kalp', '#ff5f9e');
            z.classList.add('filled');
            B.querySelector('.heart-src').classList.add('gone');
            return api.ok(['Tam yerinde!', ...U.en(q.where[2])]);
          }
          if (api.wrong('konum', [`Hımm, kalbi ${q.where[1]} koyalım.`], z) >= 2) api.hint(`.z-${q.where[0]}`);
        });
        return;
      }
      if (q.type === 'rainbow') {
        const ans = RB[q.miss];
        const opts = U.shuffle([ans, ...U.shuffle(RB.filter(r => r !== ans)).slice(0, 2)]);
        B.innerHTML = `<div class="rainbow-wrap"><svg class="rbsvg" viewBox="0 0 300 170">${RB.map((r, i) => `<path d="M${30 + i * 18} 160 A${120 - i * 18} ${120 - i * 18} 0 0 1 ${270 - i * 18} 160" fill="none" stroke="${i === q.miss ? '#e8dff0' : r[0]}" stroke-width="16" ${i === q.miss ? 'stroke-dasharray="8 6" class="miss"' : ''}/>`).join('')}</svg>
          <div class="opts three">${opts.map(r => `<button class="opt round" data-c="${r[0]}" style="background:${r[0]}"></button>`).join('')}</div></div>`;
        api.prompt(['Gökkuşağının bir rengi kaybolmuş!', RB.map((r, i) => (i === q.miss ? '...' : r[1])).join(', '), 'Hangi renk eksik?']);
        B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (b.dataset.c === ans[0]) {
            const m = B.querySelector('.miss'); m.setAttribute('stroke', ans[0]); m.removeAttribute('stroke-dasharray');
            return api.ok([`${U.cap(ans[1])}! Gökkuşağı tamamlandı!`, ...U.en(ans[2])]);
          }
          if (api.wrong('renk', ['Renkleri sırayla söyleyelim: ' + RB.map(r => r[1]).join(', ')], b) >= 2) api.hint(`[data-c="${ans[0]}"]`);
        });
        return;
      }
      // spat: şekil örüntüsü
      B.innerHTML = `<div class="pat-row">${q.seq.map(([id, h]) => `<span class="ps">${I().shape(id, h)}</span>`).join('')}<span class="ps q">?</span></div>
        <div class="opts three">${q.opts.map(([id, h]) => `<button class="opt card" data-s="${id}">${I().shape(id, h)}</button>`).join('')}</div>`;
      api.prompt(['Örüntüye bak: ' + q.seq.map(s => shp(s[0]).tr).join(', ') + '...', 'Sırada hangisi var?']);
      B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (api.busy) return;
        if (b.dataset.s === q.ans[0]) { const s = B.querySelector('.ps.q'); s.classList.remove('q'); s.innerHTML = I().shape(q.ans[0], q.ans[1]); return api.ok([`${U.cap(shp(q.ans[0]).tr)}! Örüntüyü buldun!`]); }
        if (api.wrong('oruntu', ['Örüntüyü baştan söyleyelim: ' + q.seq.map(s => shp(s[0]).tr).join(', ')], b) >= 2) api.hint(`[data-s="${q.ans[0]}"]`);
      });
    }
  });
})();
