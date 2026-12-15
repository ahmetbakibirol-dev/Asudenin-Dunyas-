// Karakter çizimleri: katmanlı, gölgeli SVG. Kıyafet, takı, oje, toka ve yüz boyası üzerlerine giydirilir.
AD.art = (function () {
  let seq = 0;
  const uid = () => 'a' + (++seq);
  const f1 = n => (+n).toFixed(1);

  // Renk karıştırma: mix('#ff0000', '#ffffff', 0.5)
  function mix(a, b, t) {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }
  const light = (h, t) => mix(h, '#ffffff', t);
  const dark = (h, t) => mix(h, '#000000', t);

  const CHAR = {
    pamuk:   { kind: 'rabbit',   skin: '#fffafd', skin2: '#f6dbe8', line: '#e9b2cb', eye: '#8a4fc0', dress: '#ff8fc0', dress2: '#ffd3e6' },
    minnos:  { kind: 'cat',      skin: '#ffffff', skin2: '#e6e0ef', line: '#c9bcd9', eye: '#2fa36f', dress: '#7cc8ff', dress2: '#d3edff' },
    bal:     { kind: 'bear',     skin: '#d9a066', skin2: '#b27a43', line: '#94612f', muzzle: '#f7e0c0', eye: '#5a3418', dress: '#ffc94a', dress2: '#fff0b5' },
    isilti:  { kind: 'unicorn',  skin: '#fffaff', skin2: '#e7dafa', line: '#cbb3ee', eye: '#7a4fd0', dress: '#b596ff', dress2: '#e4d8ff' },
    bambu:   { kind: 'panda',    skin: '#ffffff', skin2: '#e9e9ef', line: '#b8b8c8', hand: '#33333d', eye: '#3b2b22', dress: '#86dba2', dress2: '#d3f6de' },
    findik:  { kind: 'fox',      skin: '#ff9a4d', skin2: '#e5742a', line: '#c05a1b', muzzle: '#fff7ef', eye: '#6b3510', dress: '#6fc3ff', dress2: '#cfeaff' },
    pofuduk: { kind: 'lamb',     skin: '#fff1e2', skin2: '#f0d8bf', line: '#d6b796', wool: '#fffdf7', eye: '#6b4430', dress: '#ffa8c2', dress2: '#ffdbe6' },
    buzi:    { kind: 'penguin',  skin: '#344573', skin2: '#202c50', line: '#18213d', face: '#ffffff', eye: '#2a2a40', dress: '#ff8fa8', dress2: '#ffd2dc' },
    gul:     { kind: 'princess', skin: '#f7d2b6', skin2: '#e4ae8c', line: '#cf9a76', hair: '#7a4330', hair2: '#4f2719', hairStyle: 'long',     crown: 'tac',       eye: '#6b3d22', dress: '#ff6fae', dress2: '#ffc4de' },
    lale:    { kind: 'princess', skin: '#ffe3d0', skin2: '#f3c2a4', line: '#e0a888', hair: '#b86ae0', hair2: '#7c3aa8', hairStyle: 'bob',      crown: 'cicektaci', eye: '#6a2f9a', dress: '#c99bff', dress2: '#ecdcff', wings: true },
    inci:    { kind: 'princess', skin: '#c98d66', skin2: '#a96c47', line: '#91573a', hair: '#2e1d17', hair2: '#160c08', hairStyle: 'wavy',     crown: 'deniz',     eye: '#3a2316', dress: '#47c6d6', dress2: '#bff0f5' },
    lily:    { kind: 'princess', skin: '#ffe9da', skin2: '#f4c9ad', line: '#e2b092', hair: '#f6c64a', hair2: '#d79a1c', hairStyle: 'pigtails', crown: 'fiyonk',    eye: '#2f74c9', dress: '#ffcfe6', dress2: '#fff0f7' }
  };
  const ALL = Object.keys(CHAR);
  const PRINCESSES = ['gul', 'lale', 'inci', 'lily'];
  const ANIMALS = ['pamuk', 'minnos', 'bal', 'isilti', 'bambu', 'findik', 'pofuduk', 'buzi'];

  const COLORS = [
    { id: 'pembe',   tr: 'pembe',   en: 'pink',   hex: '#ff6fb1' },
    { id: 'kirmizi', tr: 'kırmızı', en: 'red',    hex: '#ef3b4b' },
    { id: 'mor',     tr: 'mor',     en: 'purple', hex: '#9b5cf6' },
    { id: 'mavi',    tr: 'mavi',    en: 'blue',   hex: '#3b82f6' },
    { id: 'sari',    tr: 'sarı',    en: 'yellow', hex: '#facc15' },
    { id: 'yesil',   tr: 'yeşil',   en: 'green',  hex: '#22c55e' },
    { id: 'turuncu', tr: 'turuncu', en: 'orange', hex: '#fb923c' }
  ];
  const BEADS = [
    { id: 'pembe', tr: 'pembe', en: 'pink',   hex: '#ff7eb6' },
    { id: 'beyaz', tr: 'beyaz', en: 'white',  hex: '#f7f3fa' },
    { id: 'mor',   tr: 'mor',   en: 'purple', hex: '#a06bff' },
    { id: 'mavi',  tr: 'mavi',  en: 'blue',   hex: '#5aa9ff' },
    { id: 'sari',  tr: 'sarı',  en: 'yellow', hex: '#ffd23f' }
  ];
  const color = id => COLORS.find(c => c.id === id);
  const bead = id => BEADS.find(c => c.id === id);

  // ---------- Küçük şekiller ----------
  function starPath(cx, cy, r, inner) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * (inner || 0.45) : r;
      d += (i ? 'L' : 'M') + f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a));
    }
    return d + 'Z';
  }
  function star(cx, cy, r, fill) {
    return `<path d="${starPath(cx, cy, r)}" fill="${fill}" stroke="${dark(fill, 0.18)}" stroke-width="${f1(r / 9)}" stroke-linejoin="round"/>`
      + `<path d="${starPath(cx - r * 0.12, cy - r * 0.12, r * 0.42)}" fill="#fff" opacity="0.45"/>`;
  }
  const heartD = 'M0 10 C-16 0 -11 -13 0 -5 C11 -13 16 0 0 10Z';
  function heart(cx, cy, r, fill) {
    const s = r / 11;
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${s.toFixed(3)})"><path d="${heartD}" fill="${fill}" stroke="${dark(fill, 0.2)}" stroke-width="1.4"/><ellipse cx="-5" cy="-4" rx="3" ry="2" fill="#fff" opacity="0.6" transform="rotate(-30 -5 -4)"/></g>`;
  }
  function flower(cx, cy, r, fill) {
    cx = +cx; cy = +cy; r = +r;
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
      s += `<circle cx="${f1(cx + r * 0.55 * Math.cos(a))}" cy="${f1(cy + r * 0.55 * Math.sin(a))}" r="${f1(r * 0.46)}" fill="${fill}" stroke="${dark(fill, 0.15)}" stroke-width="${f1(r / 14)}"/>`;
    }
    return s + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.32)}" fill="#ffd94a" stroke="#f0b323" stroke-width="${f1(r / 14)}"/>`;
  }
  function butterfly(x, y, r) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(r / 10).toFixed(3)})"><ellipse cx="-5.5" cy="-3" rx="5.5" ry="6.5" fill="#a76bff" stroke="#7b45d6" stroke-width=".6"/><ellipse cx="5.5" cy="-3" rx="5.5" ry="6.5" fill="#a76bff" stroke="#7b45d6" stroke-width=".6"/><ellipse cx="-4.5" cy="5" rx="4.2" ry="4.2" fill="#ff7fc0"/><ellipse cx="4.5" cy="5" rx="4.2" ry="4.2" fill="#ff7fc0"/><circle cx="-5.5" cy="-4" r="1.8" fill="#fff" opacity=".7"/><circle cx="5.5" cy="-4" r="1.8" fill="#fff" opacity=".7"/><rect x="-1" y="-7" width="2" height="15" rx="1" fill="#5b3a6b"/></g>`;
  }
  function rainbow(x, y, r) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(r / 10).toFixed(3)})" fill="none" stroke-linecap="round"><path d="M-10 5 A10 10 0 0 1 10 5" stroke="#ff5a5a" stroke-width="3"/><path d="M-6.8 5 A6.8 6.8 0 0 1 6.8 5" stroke="#ffd23f" stroke-width="3"/><path d="M-3.6 5 A3.6 3.6 0 0 1 3.6 5" stroke="#4fb3ff" stroke-width="3"/></g>`;
  }
  function moon(x, y, r) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(r / 10).toFixed(3)})"><path d="M3 -9.5 A10 10 0 1 0 3 9.5 A11 11 0 0 1 3 -9.5Z" fill="#ffd94a" stroke="#f2b632" stroke-width="1"/></g>`;
  }

  const CLIP = {
    yildiz: { tr: 'yıldız', en: 'star',   draw: (x, y, r) => star(x, y, r, '#ffc83d') },
    kalp:   { tr: 'kalp',   en: 'heart',  draw: (x, y, r) => heart(x, y, r, '#ff4f8b') },
    cicek:  { tr: 'çiçek',  en: 'flower', draw: (x, y, r) => flower(x, y, r, '#b57cff') }
  };
  const PAINT = {
    kelebek:   { tr: 'kelebek',   en: 'butterfly', draw: butterfly },
    gokkusagi: { tr: 'gökkuşağı', en: 'rainbow',   draw: rainbow },
    ay:        { tr: 'ay',        en: 'moon',      draw: moon }
  };

  // ---------- Giyinme Odası eşyaları ----------
  // slot: head | dress | acc | shoes | special
  const ITEMS = [
    { id: 'tac',       slot: 'head',    tr: 'taç',             en: 'crown',     price: 2 },
    { id: 'tiara',     slot: 'head',    tr: 'tiara',           en: 'tiara',     price: 3 },
    { id: 'fiyonk',    slot: 'head',    tr: 'fiyonk',          en: 'bow',       price: 1 },
    { id: 'cicektaci', slot: 'head',    tr: 'çiçek tacı',      en: 'flower crown', price: 2 },
    { id: 'kabarik',   slot: 'dress',   tr: 'kabarık etek',    en: 'tutu',      price: 2 },
    { id: 'balo',      slot: 'dress',   tr: 'balo elbisesi',   en: 'ball gown', price: 5 },
    { id: 'peri',      slot: 'dress',   tr: 'peri elbisesi',   en: 'fairy dress', price: 4 },
    { id: 'kolye',     slot: 'acc',     tr: 'kolye',           en: 'necklace',  price: 2 },
    { id: 'gozluk',    slot: 'acc',     tr: 'kalpli gözlük',   en: 'glasses',   price: 1 },
    { id: 'canta',     slot: 'acc',     tr: 'çanta',           en: 'bag',       price: 2 },
    { id: 'asa',       slot: 'acc',     tr: 'sihirli asa',     en: 'magic wand', price: 3 },
    { id: 'parlak',    slot: 'shoes',   tr: 'parlak ayakkabı', en: 'shoes',     price: 1 },
    { id: 'bale',      slot: 'shoes',   tr: 'bale ayakkabısı', en: 'ballet shoes', price: 2 },
    { id: 'kanat',     slot: 'special', tr: 'peri kanadı',     en: 'wings',     price: 4 },
    { id: 'pelerin',   slot: 'special', tr: 'pelerin',         en: 'cape',      price: 5 },
    { id: 'gokkusagi', slot: 'special', tr: 'gökkuşağı saç',   en: 'rainbow hair', price: 6 }
  ];
  const item = id => ITEMS.find(i => i.id === id);
  const SLOTS = [
    { id: 'head', tr: 'Baş' }, { id: 'dress', tr: 'Elbise' }, { id: 'acc', tr: 'Aksesuar' },
    { id: 'shoes', tr: 'Ayakkabı' }, { id: 'special', tr: 'Özel' }
  ];

  // ---------- Katmanlar ----------
  function gradDefs(u, c, look) {
    const hair = look.special === 'gokkusagi'
      ? `<linearGradient id="${u}h" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff7aa8"/><stop offset=".2" stop-color="#ffb065"/><stop offset=".4" stop-color="#ffe36b"/><stop offset=".6" stop-color="#7fe0a0"/><stop offset=".8" stop-color="#7cc4ff"/><stop offset="1" stop-color="#c39bff"/></linearGradient>`
      : `<linearGradient id="${u}h" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${light(c.hair || '#000000', 0.18)}"/><stop offset="1" stop-color="${c.hair2 || '#000000'}"/></linearGradient>`;
    return `<defs>
      <radialGradient id="${u}s" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="${light(c.skin, 0.4)}"/><stop offset=".72" stop-color="${c.skin}"/><stop offset="1" stop-color="${c.skin2}"/></radialGradient>
      <linearGradient id="${u}e" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${dark(c.eye, 0.35)}"/><stop offset="1" stop-color="${light(c.eye, 0.45)}"/></linearGradient>
      <radialGradient id="${u}k" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff7fae" stop-opacity=".55"/><stop offset="1" stop-color="#ff7fae" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffcf3f"/><stop offset="1" stop-color="#e79a12"/></linearGradient>
      ${hair}
    </defs>`;
  }

  // Elbiseler
  function dressDefault(c, u) {
    const d = c.dress, d2 = c.dress2;
    let sc = '';
    for (let i = 0; i < 6; i++) sc += ' a12.67 9 0 0 0 25.33 0';
    return `<defs><linearGradient id="${u}d" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${light(d, 0.25)}"/><stop offset=".6" stop-color="${d}"/><stop offset="1" stop-color="${dark(d, 0.1)}"/></linearGradient></defs>
      <path d="M96 212 Q64 240 44 282${sc} Q174 240 144 212Z" fill="url(#${u}d)" stroke="${dark(d, 0.18)}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M58 268 Q120 282 182 268" fill="none" stroke="${d2}" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <path d="M92 236 Q88 258 80 274 M120 236 L120 280 M148 236 Q152 258 160 274" stroke="${dark(d, 0.12)}" stroke-width="2" fill="none" opacity=".35"/>
      <path d="M90 176 Q120 168 150 176 L146 216 L94 216Z" fill="url(#${u}d)" stroke="${dark(d, 0.18)}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="92" y="207" width="56" height="11" rx="5.5" fill="${d2}" stroke="${dark(d, 0.15)}" stroke-width="1.5"/>
      ${bow(120, 212, 9, light(d, 0.1))}`;
  }
  function dressKabarik(u) {
    const layers = ['#ffb3da', '#ff8cc8', '#ff6fb6'];
    let s = `<defs><linearGradient id="${u}d" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd6ec"/><stop offset="1" stop-color="#ff7ec0"/></linearGradient></defs>`;
    layers.forEach((col, i) => {
      const w = 92 - i * 12, y = 278 - i * 16;
      let z = `M${120 - w} ${y}`;
      for (let k = 0; k < 8; k++) z += ` q${f1(w / 8)} 12 ${f1(w / 4)} 0`;
      s += `<path d="M98 212 Q${120 - w + 10} ${y - 34} ${120 - w} ${y} ${z.slice(z.indexOf('q'))} Q${120 + w - 10} ${y - 34} 142 212Z" fill="${col}" stroke="#e25ea0" stroke-width="2" opacity=".96"/>`;
    });
    for (let i = 0; i < 14; i++) s += `<circle cx="${50 + (i * 37) % 140}" cy="${238 + (i * 23) % 40}" r="1.8" fill="#fff" opacity=".9"/>`;
    s += `<path d="M90 176 Q120 168 150 176 L146 216 L94 216Z" fill="url(#${u}d)" stroke="#e25ea0" stroke-width="2.5"/>`
      + `<rect x="92" y="207" width="56" height="11" rx="5.5" fill="#fff" stroke="#e25ea0" stroke-width="1.5"/>${bow(120, 212, 9, '#ff5fae')}`;
    return s;
  }
  function dressBalo(u) {
    return `<defs><linearGradient id="${u}d" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e2b8ff"/><stop offset=".55" stop-color="#b46cff"/><stop offset="1" stop-color="#8a3fe0"/></linearGradient></defs>
      <path d="M96 212 Q60 250 30 298 L210 298 Q180 250 144 212Z" fill="url(#${u}d)" stroke="#7330c4" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M36 290 Q120 304 204 290" fill="none" stroke="url(#${u}g)" stroke-width="6" stroke-linecap="round"/>
      <path d="M70 258 Q96 248 106 222 M170 258 Q144 248 134 222" fill="none" stroke="#f3e2ff" stroke-width="3" opacity=".7"/>
      ${[60, 90, 120, 150, 180].map((x, i) => star(x, 276 - (i % 2) * 6, 4.5, '#ffe36b')).join('')}
      <path d="M90 176 Q120 168 150 176 L146 216 L94 216Z" fill="url(#${u}d)" stroke="#7330c4" stroke-width="2.5"/>
      <path d="M92 210 Q120 222 148 210" fill="none" stroke="url(#${u}g)" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="216" r="6" fill="#ff6fb1" stroke="#fff" stroke-width="2"/>`;
  }
  function dressPeri(u) {
    let s = `<defs><linearGradient id="${u}d" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c8fff0"/><stop offset="1" stop-color="#3fc7a7"/></linearGradient></defs>`;
    const petals = [[-58, 274], [-34, 284], [-10, 288], [14, 288], [38, 284], [60, 274]];
    petals.forEach(([dx, y], i) => {
      const x = 120 + dx;
      s += `<path d="M${120 + dx * 0.25} 214 Q${x - 24} ${y - 30} ${x} ${y} Q${x + 24} ${y - 30} ${120 + dx * 0.25 + 4} 214Z" fill="${i % 2 ? '#7fe3cb' : '#b99bff'}" stroke="${i % 2 ? '#2fae8e' : '#8661e0'}" stroke-width="2"/>`;
    });
    s += `<path d="M90 176 Q120 168 150 176 L146 216 L94 216Z" fill="url(#${u}d)" stroke="#2fae8e" stroke-width="2.5"/>`
      + flower(120, 210, 9, '#ff8fc8');
    return s;
  }
  function bow(x, y, r, fill) {
    return `<g transform="translate(${x} ${y})"><path d="M0 0 L${-r * 1.6} ${-r} L${-r * 1.6} ${r}Z" fill="${fill}" stroke="${dark(fill, 0.25)}" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 0 L${r * 1.6} ${-r} L${r * 1.6} ${r}Z" fill="${fill}" stroke="${dark(fill, 0.25)}" stroke-width="1.5" stroke-linejoin="round"/><circle r="${r * 0.5}" fill="${light(fill, 0.2)}" stroke="${dark(fill, 0.25)}" stroke-width="1.5"/></g>`;
  }

  function dressLayer(c, look, u) {
    if (look.dress === 'kabarik') return dressKabarik(u);
    if (look.dress === 'balo') return dressBalo(u);
    if (look.dress === 'peri') return dressPeri(u);
    return dressDefault(c, u);
  }

  function sleeveColor(c, look) {
    return { kabarik: '#ffc4e2', balo: '#d8a8ff', peri: '#bff5e6' }[look.dress] || c.dress2;
  }

  function legsShoes(c, look) {
    if (look.dress === 'balo') return '';
    const leg = c.kind === 'penguin' ? '#ffa53b' : (c.hand || c.skin);
    let s = `<rect x="98" y="276" width="12" height="16" rx="5" fill="${leg}"/><rect x="130" y="276" width="12" height="16" rx="5" fill="${leg}"/>`;
    if (look.shoes === 'parlak') {
      s += `<ellipse cx="102" cy="292" rx="14" ry="6.5" fill="#ffd34d" stroke="#e0a21a" stroke-width="2"/><ellipse cx="138" cy="292" rx="14" ry="6.5" fill="#ffd34d" stroke="#e0a21a" stroke-width="2"/>`
        + star(102, 289, 4, '#fff') + star(138, 289, 4, '#fff');
    } else if (look.shoes === 'bale') {
      s += `<path d="M98 280 L110 286 M110 280 L98 286 M130 280 L142 286 M142 280 L130 286" stroke="#ff8cc8" stroke-width="2"/>`
        + `<ellipse cx="102" cy="292" rx="13" ry="6" fill="#ffb3d6" stroke="#f07ab4" stroke-width="2"/><ellipse cx="138" cy="292" rx="13" ry="6" fill="#ffb3d6" stroke="#f07ab4" stroke-width="2"/>`;
    } else {
      const sh = c.kind === 'penguin' ? '#ffa53b' : dark(c.dress, 0.12);
      s += `<ellipse cx="102" cy="292" rx="12.5" ry="6" fill="${sh}" stroke="${dark(sh, 0.2)}" stroke-width="1.8"/><ellipse cx="138" cy="292" rx="12.5" ry="6" fill="${sh}" stroke="${dark(sh, 0.2)}" stroke-width="1.8"/>`
        + `<ellipse cx="98" cy="290" rx="4" ry="1.8" fill="#fff" opacity=".5"/><ellipse cx="134" cy="290" rx="4" ry="1.8" fill="#fff" opacity=".5"/>`;
    }
    return s;
  }

  // Arka katman: kulaklar, uzun saç, kuyruk, kanat, pelerin
  function backLayer(c, look, u, id) {
    let s = '';
    if (look.special === 'pelerin') {
      s += `<path d="M86 176 Q60 220 26 292 Q120 306 214 292 Q180 220 154 176Z" fill="#8f4fe0" stroke="#6a2fb8" stroke-width="2.5"/><path d="M30 288 Q120 302 210 288" fill="none" stroke="url(#${u}g)" stroke-width="5"/>`;
    }
    if (look.special === 'kanat' || c.wings) {
      const w = (x, sx) => `<g transform="translate(${x} 196) scale(${sx} 1)"><path d="M0 0 Q48 -64 62 -18 Q66 8 0 6Z" fill="#cfe9ff" fill-opacity=".85" stroke="#8cc2f2" stroke-width="2"/><path d="M0 8 Q44 18 46 46 Q24 56 0 14Z" fill="#f3d1ff" fill-opacity=".85" stroke="#c99be8" stroke-width="2"/><circle cx="34" cy="-22" r="4" fill="#fff" opacity=".8"/></g>`;
      s += w(100, -1) + w(140, 1);
    }
    const k = c.kind, sk = `url(#${u}s)`, ln = c.line;
    if (k === 'rabbit') {
      const ear = (x, rot) => `<g transform="rotate(${rot} ${x} 60)"><ellipse cx="${x}" cy="30" rx="18" ry="46" fill="${sk}" stroke="${ln}" stroke-width="3"/><ellipse cx="${x}" cy="34" rx="8.5" ry="33" fill="#ffb6d3"/></g>`;
      s += ear(94, -14) + ear(146, 14);
    } else if (k === 'cat') {
      s += `<path d="M64 92 L70 30 L114 60Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M74 78 L77 44 L101 62Z" fill="#ffc2d8"/>`
        + `<path d="M176 92 L170 30 L126 60Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M166 78 L163 44 L139 62Z" fill="#ffc2d8"/>`
        + `<path d="M176 282 Q222 264 214 214 Q210 196 222 186" fill="none" stroke="${ln}" stroke-width="16" stroke-linecap="round"/><path d="M176 282 Q222 264 214 214 Q210 196 222 186" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
    } else if (k === 'bear') {
      s += `<circle cx="68" cy="64" r="22" fill="${sk}" stroke="${ln}" stroke-width="3"/><circle cx="68" cy="66" r="11" fill="${c.muzzle}"/>`
        + `<circle cx="172" cy="64" r="22" fill="${sk}" stroke="${ln}" stroke-width="3"/><circle cx="172" cy="66" r="11" fill="${c.muzzle}"/>`;
    } else if (k === 'panda') {
      s += `<circle cx="70" cy="62" r="22" fill="#33333d"/><circle cx="170" cy="62" r="22" fill="#33333d"/><circle cx="64" cy="56" r="6" fill="#55556a"/><circle cx="164" cy="56" r="6" fill="#55556a"/>`;
    } else if (k === 'fox') {
      s += `<path d="M180 286 Q236 262 220 208 Q214 186 200 196 Q206 240 168 262Z" fill="${c.skin}" stroke="${ln}" stroke-width="3"/><path d="M220 208 Q214 186 200 196 Q204 210 212 218Z" fill="#fff"/>`
        + `<path d="M60 96 L64 22 L114 58Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M64 22 L70 44 L84 40Z" fill="#5a2e12"/><path d="M72 80 L72 46 L100 62Z" fill="#fff3e6"/>`
        + `<path d="M180 96 L176 22 L126 58Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M176 22 L170 44 L156 40Z" fill="#5a2e12"/><path d="M168 80 L168 46 L140 62Z" fill="#fff3e6"/>`;
    } else if (k === 'lamb') {
      s += `<ellipse cx="54" cy="112" rx="24" ry="11" transform="rotate(-24 54 112)" fill="${c.skin2}" stroke="${ln}" stroke-width="2.5"/>`
        + `<ellipse cx="186" cy="112" rx="24" ry="11" transform="rotate(24 186 112)" fill="${c.skin2}" stroke="${ln}" stroke-width="2.5"/>`;
    } else if (k === 'unicorn') {
      const mane = ['#ff8fb8', '#ffb86b', '#ffe46b', '#8fe0a0', '#8fc8ff', '#c4a0ff'];
      const pts = [[166, 60], [182, 84], [190, 110], [188, 136], [180, 160], [166, 180]];
      s += pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="${mane[i]}" stroke="${dark(mane[i], 0.12)}" stroke-width="2"/>`).join('')
        + `<path d="M76 74 L84 34 L106 58Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M84 66 L87 46 L98 58Z" fill="#ffc8e0"/>`
        + `<path d="M164 74 L156 34 L134 58Z" fill="${sk}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M156 66 L153 46 L142 58Z" fill="#ffc8e0"/>`;
    } else if (k === 'princess') {
      const H = `url(#${u}h)`, hl = dark(c.hair2, 0.2);
      if (c.hairStyle === 'long') {
        s += `<path d="M56 112 Q42 214 72 238 Q96 228 120 236 Q144 228 168 238 Q198 214 184 112 Q182 44 120 42 Q58 44 56 112Z" fill="${H}" stroke="${hl}" stroke-width="2.5"/>`;
      } else if (c.hairStyle === 'wavy') {
        s += `<path d="M58 110 Q40 140 52 166 Q36 192 56 216 Q48 240 76 248 Q100 240 120 248 Q140 240 164 248 Q192 240 184 216 Q204 192 188 166 Q200 140 182 110 Q180 42 120 40 Q60 42 58 110Z" fill="${H}" stroke="${hl}" stroke-width="2.5"/>`;
      } else if (c.hairStyle === 'bob') {
        s += `<path d="M54 118 Q48 48 120 42 Q192 48 186 118 Q190 160 172 172 Q160 156 160 140 L80 140 Q80 156 68 172 Q50 160 54 118Z" fill="${H}" stroke="${hl}" stroke-width="2.5"/>`;
      } else if (c.hairStyle === 'pigtails') {
        const tail = (x, d) => `<path d="M${x} 96 Q${x + d * 40} 120 ${x + d * 30} 178 Q${x + d * 20} 212 ${x + d * 40} 226 Q${x + d * 6} 224 ${x - d * 2} 190 Q${x - d * 10} 140 ${x} 96Z" fill="${H}" stroke="${hl}" stroke-width="2.5"/>`;
        s += tail(62, -1) + tail(178, 1)
          + `<path d="M58 112 Q54 46 120 42 Q186 46 182 112 Q176 140 120 142 Q64 140 58 112Z" fill="${H}" stroke="${hl}" stroke-width="2.5"/>`
          + bow(56, 102, 9, '#ff6fae') + bow(184, 102, 9, '#ff6fae');
      }
    }
    return s;
  }

  // Yüz üstü: kahkül, boynuz, yün
  function frontLayer(c, look, u) {
    const k = c.kind;
    if (k === 'unicorn') {
      return `<defs><linearGradient id="${u}horn" x1="0" x2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset="1" stop-color="#f2b632"/></linearGradient></defs>`
        + `<path d="M120 0 L106 54 L134 54Z" fill="url(#${u}horn)" stroke="#e2a21e" stroke-width="2" stroke-linejoin="round"/>`
        + `<path d="M111 40 L130 33 M113 27 L127 21 M116 14 L124 10" stroke="#e2a21e" stroke-width="2.5" stroke-linecap="round"/>`
        + `<path d="M96 58 Q112 40 136 52 Q126 70 102 72Z" fill="#ff8fb8" stroke="#e86d9c" stroke-width="2"/><path d="M124 54 Q144 46 156 62 Q140 70 128 66Z" fill="#c4a0ff" stroke="#9c74e8" stroke-width="2"/>`
        + (look.special === 'gokkusagi' ? rainbowTuft() : '');
    }
    if (k === 'lamb') {
      const pts = [[70, 86, 17], [80, 66, 19], [100, 54, 20], [120, 50, 21], [140, 54, 20], [160, 66, 19], [170, 86, 17]];
      return pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${look.special === 'gokkusagi' ? ['#ffb3c9', '#ffd59a', '#fff09a', '#b9f0c8', '#b7dcff', '#dcc6ff', '#ffb3c9'][pts.indexOf(p)] : c.wool}" stroke="#e7dccd" stroke-width="2.5"/>`).join('')
        + `<circle cx="112" cy="46" r="6" fill="#fff" opacity=".8"/>`;
    }
    if (k === 'penguin') {
      return `<path d="M112 52 Q116 36 124 44 Q128 34 134 46" fill="none" stroke="${c.skin}" stroke-width="5" stroke-linecap="round"/>` + (look.special === 'gokkusagi' ? rainbowTuft() : '');
    }
    if (k === 'princess') {
      const H = `url(#${u}h)`, hl = dark(c.hair2, 0.2);
      return `<path d="M58 110 Q58 46 120 44 Q182 46 182 110 Q174 82 152 74 Q140 88 114 80 Q94 94 70 92 Q62 98 58 110Z" fill="${H}" stroke="${hl}" stroke-width="2.5" stroke-linejoin="round"/>`
        + `<path d="M84 62 Q104 52 126 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>`;
    }
    return look.special === 'gokkusagi' ? rainbowTuft() : '';
  }
  function rainbowTuft() {
    const cols = ['#ff7aa8', '#ffb065', '#ffe36b', '#7fe0a0', '#7cc4ff', '#c39bff'];
    return cols.map((col, i) => `<ellipse cx="${92 + i * 11}" cy="${58 - Math.abs(2.5 - i) * -2}" rx="7" ry="15" transform="rotate(${-25 + i * 10} ${92 + i * 11} 58)" fill="${col}" stroke="${dark(col, 0.15)}" stroke-width="1.5"/>`).join('');
  }

  // Yüz ayrıntıları (gözlerin altında kalanlar)
  function faceLayer(c) {
    const k = c.kind;
    if (k === 'panda') return `<ellipse cx="96" cy="116" rx="19" ry="23" transform="rotate(22 96 116)" fill="#33333d"/><ellipse cx="144" cy="116" rx="19" ry="23" transform="rotate(-22 144 116)" fill="#33333d"/><ellipse cx="120" cy="140" rx="20" ry="13" fill="#f4f4f8"/>`;
    if (k === 'fox') return `<path d="M60 124 Q76 158 120 172 Q164 158 180 124 Q150 140 120 128 Q90 140 60 124Z" fill="${c.muzzle}"/>`;
    if (k === 'bear') return `<ellipse cx="120" cy="140" rx="25" ry="18" fill="${c.muzzle}" stroke="${c.line}" stroke-width="1.5" opacity=".95"/>`;
    if (k === 'penguin') return `<path d="M120 80 Q100 62 80 76 Q58 98 66 134 Q78 168 120 172 Q162 168 174 134 Q182 98 160 76 Q140 62 120 80Z" fill="${c.face}"/>`;
    return '';
  }

  function noseLayer(c) {
    const k = c.kind;
    if (k === 'rabbit' || k === 'cat') {
      let s = `<path d="M114 124 Q120 120 126 124 L120 131Z" fill="#ff8fb8" stroke="#e46a9a" stroke-width="1.2" stroke-linejoin="round"/>`;
      if (k === 'cat') s += `<path d="M62 126 L84 130 M62 138 L84 136 M178 126 L156 130 M178 138 L156 136" stroke="#c9bcd9" stroke-width="2" stroke-linecap="round"/>`;
      return s;
    }
    if (k === 'bear' || k === 'panda' || k === 'fox') return `<ellipse cx="120" cy="130" rx="8" ry="5.5" fill="#3a2418"/><ellipse cx="118" cy="128.5" rx="2.5" ry="1.4" fill="#fff" opacity=".6"/>`;
    if (k === 'penguin') return `<path d="M110 126 Q120 118 130 126 L120 136Z" fill="#ffa53b" stroke="#e5861b" stroke-width="1.5" stroke-linejoin="round"/>`;
    if (k === 'lamb') return `<path d="M115 127 Q120 124 125 127 Q120 132 115 127Z" fill="#c98a74"/>`;
    return `<path d="M118 126 Q120 129 122 126" fill="none" stroke="${c.line}" stroke-width="2" stroke-linecap="round"/>`;
  }

  function eyesLayer(c, mood, u) {
    const ink = '#2a1830';
    const lashes = `<path d="M84 104 L78 99 M87 100 L83 94 M156 104 L162 99 M153 100 L157 94" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    if (mood === 'joy') {
      return `<path d="M86 114 Q96 100 106 114 M134 114 Q144 100 154 114" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
        + `<path d="M84 108 L79 104 M156 108 L161 104" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    const big = mood === 'surprised';
    const rx = big ? 12.5 : 11, ry = big ? 15 : 13.5;
    const one = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${ink}"/>`
      + `<ellipse cx="${x}" cy="${y + 2.5}" rx="${rx - 2.6}" ry="${ry - 3.6}" fill="url(#${u}e)"/>`
      + `<ellipse cx="${x}" cy="${y + 1.5}" rx="${rx - 6.4}" ry="${ry - 7.6}" fill="#160b1a"/>`
      + `<circle cx="${x + 4}" cy="${y - 5}" r="4.4" fill="#fff"/><circle cx="${x - 4}" cy="${y + 6}" r="2.1" fill="#fff" opacity=".85"/>`;
    let s = one(96, 112) + one(144, 112) + lashes;
    const bc = c.kind === 'penguin' ? '#ffffff' : dark(c.line, 0.15);
    if (mood === 'sad') {
      s += `<path d="M84 92 Q94 90 104 84 M136 84 Q146 90 156 92" fill="none" stroke="${bc}" stroke-width="3.5" stroke-linecap="round"/>`
        + `<path d="M152 126 Q148 134 152 138 Q156 134 152 126Z" fill="#8fd0ff" stroke="#5aaee8" stroke-width="1"/>`;
    } else if (big) {
      s += `<path d="M84 86 Q96 78 106 84 M134 84 Q144 78 156 86" fill="none" stroke="${bc}" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    return s;
  }

  function mouthLayer(c, mood) {
    const y = c.kind === 'bear' || c.kind === 'panda' || c.kind === 'fox' || c.kind === 'rabbit' || c.kind === 'cat' || c.kind === 'penguin' ? 4 : 0;
    const t = `transform="translate(0 ${y})"`;
    if (mood === 'joy') return `<g ${t}><path d="M104 136 Q120 162 136 136 Q120 141 104 136Z" fill="#c2335f" stroke="#a52650" stroke-width="2" stroke-linejoin="round"/><path d="M111 148 Q120 156 129 148 Q120 144 111 148Z" fill="#ff8fb0"/></g>`;
    if (mood === 'sad') return `<g ${t}><path d="M108 148 Q120 138 132 148" fill="none" stroke="#a52650" stroke-width="4" stroke-linecap="round"/></g>`;
    if (mood === 'surprised') return `<g ${t}><ellipse cx="120" cy="144" rx="7" ry="9" fill="#c2335f" stroke="#a52650" stroke-width="2"/></g>`;
    if (mood === 'wait') return `<g ${t}><path d="M111 139 Q120 146 129 139" fill="none" stroke="#a52650" stroke-width="3.6" stroke-linecap="round"/></g>`;
    return `<g ${t}><path d="M106 136 Q120 152 134 136" fill="none" stroke="#a52650" stroke-width="4" stroke-linecap="round"/></g>`;
  }

  // Baş eşyaları
  function headItem(id, u) {
    if (id === 'tac') {
      return `<path d="M88 60 L92 28 L107 44 L120 18 L133 44 L148 28 L152 60Z" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5" stroke-linejoin="round"/>`
        + `<rect x="86" y="54" width="68" height="11" rx="5" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5"/>`
        + `<circle cx="120" cy="40" r="5.5" fill="#ff4f8b" stroke="#fff" stroke-width="1.5"/><circle cx="100" cy="59.5" r="3.5" fill="#7cc4ff"/><circle cx="120" cy="59.5" r="3.5" fill="#ff6fb1"/><circle cx="140" cy="59.5" r="3.5" fill="#7cc4ff"/>`
        + `<circle cx="92" cy="28" r="3" fill="#fff6c9"/><circle cx="120" cy="18" r="3" fill="#fff6c9"/><circle cx="148" cy="28" r="3" fill="#fff6c9"/>`;
    }
    if (id === 'tiara') {
      return `<path d="M80 70 Q120 40 160 70" fill="none" stroke="#c9d3e6" stroke-width="7" stroke-linecap="round"/><path d="M80 70 Q120 40 160 70" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`
        + `<path d="M108 54 L120 30 L132 54Z" fill="#e8eef9" stroke="#a9b6cf" stroke-width="2" stroke-linejoin="round"/>`
        + `<path d="M120 33 L127 46 L120 52 L113 46Z" fill="#ff7eb6" stroke="#fff" stroke-width="1.5"/>`
        + [[92, 60], [102, 54], [138, 54], [148, 60]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="#c9d3e6" stroke-width="1.5"/>`).join('');
    }
    if (id === 'fiyonk') return bow(150, 56, 15, '#ff5fae');
    if (id === 'cicektaci') {
      let s = `<path d="M64 88 Q120 26 176 88" fill="none" stroke="#5cc47a" stroke-width="5" stroke-linecap="round"/>`;
      const cols = ['#ff8fc8', '#ffd84a', '#b57cff', '#ff6f8f', '#7cc4ff', '#ff8fc8', '#ffd84a'];
      for (let i = 0; i < 7; i++) {
        const a = (-155 + i * 21.7) * Math.PI / 180;
        const x = 120 + 62 * Math.cos(a), y = 112 + 62 * Math.sin(a) + 6;
        s += `<ellipse cx="${f1(x + 6)}" cy="${f1(y + 4)}" rx="6" ry="3" fill="#5cc47a" transform="rotate(30 ${f1(x + 6)} ${f1(y + 4)})"/>` + flower(x, y, 11, cols[i]);
      }
      return s;
    }
    if (id === 'deniz') {
      let s = `<path d="M86 66 Q120 46 154 66" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
      s += `<path d="M100 60 Q100 30 120 26 Q140 30 140 60 Q120 66 100 60Z" fill="#ffc4b8" stroke="#ee8f80" stroke-width="2"/>`;
      for (let i = 0; i < 5; i++) s += `<path d="M120 60 L${104 + i * 8} ${34 + Math.abs(2 - i) * 5}" stroke="#ee8f80" stroke-width="1.6"/>`;
      s += [[90, 62], [150, 62], [104, 56], [136, 56]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fffafc" stroke="#d6c6d8" stroke-width="1.2"/>`).join('');
      return s;
    }
    return '';
  }

  function accFront(id) {
    if (id === 'kolye') {
      let s = `<path d="M96 174 Q120 196 144 174" fill="none" stroke="#e5d6e8" stroke-width="2"/>`;
      for (let i = 0; i <= 8; i++) {
        const t = i / 8, x = 96 + 48 * t, y = 174 + 4 * 22 * t * (1 - t);
        s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.4" fill="#fffafc" stroke="#cdb8d4" stroke-width="1"/>`;
      }
      return s + heart(120, 198, 8, '#ff4f8b');
    }
    if (id === 'gozluk') {
      return `<path d="M108 108 Q120 102 132 108" fill="none" stroke="#e2407f" stroke-width="3"/>`
        + `<g transform="translate(96 112) scale(1.55)"><path d="${heartD}" fill="#ff9cc6" fill-opacity=".45" stroke="#e2407f" stroke-width="2.2"/></g>`
        + `<g transform="translate(144 112) scale(1.55)"><path d="${heartD}" fill="#ff9cc6" fill-opacity=".45" stroke="#e2407f" stroke-width="2.2"/></g>`;
    }
    return '';
  }
  function accHand(id) {
    if (id === 'canta') {
      return `<path d="M38 262 Q50 238 62 262" fill="none" stroke="#c04a86" stroke-width="3"/>`
        + `<g transform="translate(50 272) scale(1.6)"><path d="${heartD}" fill="#ff6fb1" stroke="#c04a86" stroke-width="1.4"/></g><circle cx="50" cy="268" r="2.5" fill="#ffd84a"/>`;
    }
    if (id === 'asa') {
      return `<path d="M192 254 L214 196" stroke="#f2c6ff" stroke-width="5" stroke-linecap="round"/><path d="M192 254 L214 196" stroke="#b06ae0" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/>`
        + star(216, 188, 15, '#ffd84a') + `<circle cx="230" cy="176" r="2.5" fill="#fff"/><circle cx="204" cy="172" r="2" fill="#fff"/>`;
    }
    return '';
  }

  // Tokaların başın üstündeki yerleri (ilk toka tam tepede).
  const CLIP_ANGLES = [-90, -62, -118, -36, -144];

  // look = { nails, clips[], paint, head, dress, acc, shoes, special }
  // mood = happy | wait | joy | sad | surprised
  // Resim varsa (img/char-<id>-<mood> ya da img/char-<id>) onu kullanır; taç ve takılar üstüne çizilir.
  // vector: true -> her zaman çizim (salon ve Giyinme Odası katmanlı çizime ihtiyaç duyar).
  function rasterChar(id, look, mood) {
    const src = AD.asset(`char-${id}-${mood || 'happy'}`) || AD.asset(`char-${id}-happy`) || AD.asset(`char-${id}`);
    if (!src) return null;
    const u = uid(), fit = Object.assign({ dy: 15, s: 0.9 }, (AD.IMG_FIT || {})[id]);
    return `<svg class="char raster" viewBox="0 0 240 300" role="img" aria-label="${AD.store ? AD.store.name(id) : id}">
      ${gradDefs(u, CHAR[id] || CHAR.pamuk, look)}
      <ellipse cx="120" cy="294" rx="80" ry="7" fill="#5a3557" opacity=".12"/>
      <image href="${src}" x="0" y="0" width="240" height="300" preserveAspectRatio="xMidYMax meet"/>
      ${look.head ? `<g transform="translate(120 ${50 + fit.dy}) scale(${fit.s}) translate(-120 -50)">${headItem(look.head, u)}</g>` : ''}${accFront(look.acc)}${accHand(look.acc)}
    </svg>`;
  }

  function character(id, look, mood, vector) {
    look = look || {};
    if (!vector) { const r = rasterChar(id, look, mood); if (r) return r; }
    const c = CHAR[id] || CHAR.pamuk;
    const u = uid();
    const sk = `url(#${u}s)`, hand = c.hand || sk, handLine = c.hand ? dark(c.hand, 0.3) : c.line;
    const nailHex = look.nails ? color(look.nails).hex : '#fff0f5';
    const sleeve = sleeveColor(c, look);
    const arm = (x1, x2) => `<path d="M${x1} 190 Q${(x1 + x2) / 2 + (x2 < 120 ? -4 : 4)} 214 ${x2} 236" fill="none" stroke="${c.hand || c.skin}" stroke-width="15" stroke-linecap="round"/>`;
    const handG = cx => `<circle cx="${cx}" cy="244" r="17" fill="${hand}" stroke="${handLine}" stroke-width="3"/>`
      + [-8, 0, 8].map(dx => `<ellipse cx="${cx + dx}" cy="232" rx="3.8" ry="5" fill="${nailHex}" stroke="${look.nails ? dark(nailHex, 0.25) : '#e7aac2'}" stroke-width="1.1"/>`
        + (look.nails ? `<ellipse cx="${cx + dx - 1}" cy="230.5" rx="1.1" ry="1.8" fill="#fff" opacity=".7"/>` : '')).join('');
    const head = look.head || (c.kind === 'princess' ? c.crown : null);
    const paint = look.paint ? PAINT[look.paint].draw(84, 138, 12) : '';
    const clips = (look.clips || []).map((k, i) => {
      const a = CLIP_ANGLES[i % CLIP_ANGLES.length] * Math.PI / 180;
      const x = 120 + 60 * Math.cos(a), y = 112 + 60 * Math.sin(a);
      return `<g class="clip" data-i="${i}">${CLIP[k].draw(x, y, 15)}</g>`;
    }).join('');
    const neckBow = c.kind !== 'princess' && !look.acc ? bow(120, 178, 8, sleeve === c.dress2 ? dark(c.dress, 0.05) : '#ff6fb1') : '';

    return `<svg class="char" viewBox="0 0 240 300" role="img" aria-label="${AD.store ? AD.store.name(id) : id}">
      ${gradDefs(u, c, look)}
      <ellipse cx="120" cy="294" rx="80" ry="7" fill="#5a3557" opacity=".12"/>
      ${backLayer(c, look, u, id)}
      ${legsShoes(c, look)}
      ${dressLayer(c, look, u)}
      ${arm(86, 54)}${arm(154, 186)}
      <circle cx="86" cy="184" r="16" fill="${sleeve}" stroke="${dark(sleeve, 0.15)}" stroke-width="2.5"/><circle cx="154" cy="184" r="16" fill="${sleeve}" stroke="${dark(sleeve, 0.15)}" stroke-width="2.5"/>
      ${handG(50)}${handG(190)}
      ${neckBow}
      <circle cx="120" cy="112" r="62" fill="${sk}" stroke="${c.line}" stroke-width="3"/>
      ${faceLayer(c)}
      <ellipse cx="82" cy="136" rx="14" ry="9" fill="url(#${u}k)"/><ellipse cx="158" cy="136" rx="14" ry="9" fill="url(#${u}k)"/>
      ${eyesLayer(c, mood, u)}${noseLayer(c)}${mouthLayer(c, mood)}
      ${frontLayer(c, look, u)}
      ${head ? headItem(head, u) : ''}
      ${accFront(look.acc)}
      ${paint}${clips}
      ${accHand(look.acc)}
    </svg>`;
  }

  // Seçilen arkadaşın giydirilmiş hâli
  function me(mood, extra, vector) {
    const S = AD.store.state, id = S.companion || 'pamuk';
    return character(id, Object.assign({}, S.worn[id] || {}, extra || {}), mood || 'happy', vector);
  }

  // Giyinme Odası rafı için eşyanın tek başına çizimi
  function itemIcon(id) {
    const it = item(id), u = uid();
    const c = CHAR.gul;
    const defs = gradDefs(u, c, {});
    const box = {
      tac: '80 10 80 62', tiara: '74 22 92 56', fiyonk: '118 30 64 52', cicektaci: '52 26 136 76',
      kabarik: '24 166 192 128', balo: '24 166 192 136', peri: '40 166 160 130',
      kolye: '88 166 64 46', gozluk: '74 90 92 44', canta: '28 232 44 58', asa: '180 166 60 96',
      parlak: '84 272 72 30', bale: '84 272 72 30', kanat: '28 120 184 140', pelerin: '20 166 200 140', gokkusagi: '78 30 84 52'
    }[id];
    let body = '';
    if (it.slot === 'head') body = headItem(id, u);
    else if (it.slot === 'dress') body = dressLayer(c, { dress: id }, u);
    else if (id === 'kolye' || id === 'gozluk') body = accFront(id);
    else if (it.slot === 'acc') body = accHand(id);
    else if (it.slot === 'shoes') body = legsShoes({ kind: 'x', skin: '#f7d2b6', dress: '#ff6fae' }, { shoes: id });
    else if (id === 'kanat') body = backLayer({ kind: 'x' }, { special: 'kanat' }, u);
    else if (id === 'pelerin') body = backLayer({ kind: 'x' }, { special: 'pelerin' }, u);
    else if (id === 'gokkusagi') body = rainbowTuft();
    return `<svg class="ico" viewBox="${box}">${defs}${body}</svg>`;
  }

  // ---------- Salon simgeleri ----------
  function bottle(hex) {
    return `<svg class="ico" viewBox="0 0 40 60"><rect x="14" y="3" width="12" height="18" rx="3" fill="#5b3a6b"/><rect x="16" y="5" width="3" height="13" rx="1.5" fill="#fff" opacity=".3"/><rect x="7" y="19" width="26" height="36" rx="10" fill="${hex}" stroke="${dark(hex, 0.2)}" stroke-width="2"/><rect x="11" y="25" width="5" height="20" rx="2.5" fill="#fff" opacity="0.55"/><circle cx="25" cy="46" r="2" fill="#fff" opacity=".5"/></svg>`;
  }
  const clipIcon = k => `<svg class="ico" viewBox="0 0 40 40">${CLIP[k].draw(20, 20, 16)}</svg>`;
  const paintIcon = k => `<svg class="ico" viewBox="0 0 40 40">${PAINT[k].draw(20, 20, 15)}</svg>`;
  function beadIcon(id) {
    if (!id) return `<svg class="ico" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="#e7a3c4" stroke-width="2.5" stroke-dasharray="5 4"/><text x="20" y="27" text-anchor="middle" font-size="18" font-weight="800" fill="#e7a3c4">?</text></svg>`;
    const b = bead(id);
    return `<svg class="ico" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${b.hex}" stroke="${id === 'beyaz' ? '#b9a2c9' : dark(b.hex, 0.2)}" stroke-width="${id === 'beyaz' ? 3 : 2.5}"/><circle cx="15" cy="14" r="4.5" fill="#fff" opacity="0.65"/></svg>`;
  }

  return {
    CHAR, ALL, PRINCESSES, ANIMALS, COLORS, BEADS, CLIP, PAINT, ITEMS, SLOTS,
    color, bead, item, mix, light, dark, uid, f1, starPath, star, heart, flower, butterfly, rainbow, moon, bow,
    character, me, itemIcon, bottle, clipIcon, paintIcon, beadIcon
  };
})();
