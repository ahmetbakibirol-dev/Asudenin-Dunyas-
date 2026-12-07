// Çizimler: katmanlı SVG karakterler (oje, toka ve yüz boyası üzerlerine eklenir) ve simgeler.
AD.art = (function () {
  const CHAR = {
    pamuk:  { face: '#fffafd', line: '#f0c3d7', dress: '#ff9cc6', dress2: '#ffc8df' },
    isilti: { face: '#fbf4ff', line: '#d9c3f0', dress: '#b99bff', dress2: '#ddccff' },
    gul:    { face: '#f6d3bb', line: '#dfae90', dress: '#ff6fae', dress2: '#ffb3d3' }
  };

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

  const f1 = n => n.toFixed(1);

  function star(cx, cy, r, fill) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a));
    }
    return `<path d="${d}Z" fill="${fill}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  function heart(cx, cy, r, fill) {
    const s = r / 11;
    return `<path transform="translate(${f1(cx)} ${f1(cy)}) scale(${s.toFixed(3)})" d="M0 10 C-16 0 -11 -13 0 -5 C11 -13 16 0 0 10Z" fill="${fill}" stroke="#fff" stroke-width="${(1.6 / s).toFixed(2)}"/>`;
  }
  function flower(cx, cy, r, fill) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
      s += `<circle cx="${f1(cx + r * 0.55 * Math.cos(a))}" cy="${f1(cy + r * 0.55 * Math.sin(a))}" r="${f1(r * 0.45)}" fill="${fill}"/>`;
    }
    return s + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.32)}" fill="#ffd94a"/>`;
  }
  function butterfly(x, y, r) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(r / 10).toFixed(3)})"><ellipse cx="-5" cy="-3" rx="5" ry="6" fill="#a76bff"/><ellipse cx="5" cy="-3" rx="5" ry="6" fill="#a76bff"/><ellipse cx="-4" cy="5" rx="4" ry="4" fill="#ff7fc0"/><ellipse cx="4" cy="5" rx="4" ry="4" fill="#ff7fc0"/><rect x="-1" y="-7" width="2" height="15" rx="1" fill="#5b3a6b"/></g>`;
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

  // Tokaların başın üstündeki yerleri (ilk toka tam tepede).
  const CLIP_ANGLES = [-90, -62, -118, -36, -144];

  function backLayer(id, c) {
    if (id === 'pamuk') {
      const ear = (x, rot) => `<g transform="rotate(${rot} ${x} 52)"><ellipse cx="${x}" cy="30" rx="17" ry="46" fill="${c.face}" stroke="${c.line}" stroke-width="3"/><ellipse cx="${x}" cy="34" rx="8" ry="32" fill="#ffb6d3"/></g>`;
      return ear(94, -12) + ear(146, 12);
    }
    if (id === 'isilti') {
      const mane = ['#ff8fb8', '#ffb86b', '#ffe46b', '#8fe0a0', '#8fc8ff', '#c4a0ff'];
      const pts = [[168, 62], [182, 86], [188, 112], [186, 138], [178, 162], [164, 182]];
      return pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="20" fill="${mane[i]}"/>`).join('')
        + `<path d="M78 70 L86 36 L104 58Z" fill="${c.face}" stroke="${c.line}" stroke-width="3" stroke-linejoin="round"/>`
        + `<path d="M162 70 L154 36 L136 58Z" fill="${c.face}" stroke="${c.line}" stroke-width="3" stroke-linejoin="round"/>`;
    }
    // Prenses Gül: uzun saç
    return `<path d="M56 112 Q44 210 74 226 L166 226 Q196 210 184 112 Q182 46 120 44 Q58 46 56 112Z" fill="#6b3e2e"/>`;
  }

  function frontLayer(id) {
    if (id === 'isilti') {
      return `<path d="M120 2 L107 52 L133 52Z" fill="#ffd56b" stroke="#f2b632" stroke-width="2" stroke-linejoin="round"/>`
        + `<path d="M112 38 L128 32 M114 26 L126 21" stroke="#f2b632" stroke-width="2.5" stroke-linecap="round"/>`
        + `<path d="M98 56 Q112 42 132 52 Q122 66 104 70Z" fill="#ff8fb8"/>`;
    }
    if (id === 'gul') {
      return `<path d="M60 104 Q64 50 120 46 Q176 50 180 104 Q160 72 128 76 Q118 64 104 78 Q76 76 60 104Z" fill="#6b3e2e"/>`
        + `<path d="M92 54 L97 30 L110 44 L120 22 L130 44 L143 30 L148 54Z" fill="#ffcf3f" stroke="#f0ad1f" stroke-width="2" stroke-linejoin="round"/>`
        + `<circle cx="120" cy="40" r="4" fill="#ff6fae"/>`;
    }
    return '';
  }

  function mouth(mood) {
    if (mood === 'joy') return `<path d="M100 134 Q120 162 140 134Z" fill="#e2558e"/><path d="M110 146 Q120 152 130 146" fill="#ff9cc0"/>`;
    if (mood === 'wait') return `<path d="M110 138 Q120 145 130 138" fill="none" stroke="#c2457a" stroke-width="4" stroke-linecap="round"/>`;
    return `<path d="M104 136 Q120 152 136 136" fill="none" stroke="#c2457a" stroke-width="4" stroke-linecap="round"/>`;
  }

  // look = { nails: 'pembe', clips: ['yildiz', ...], paint: 'kelebek' }
  function character(id, look, mood) {
    look = look || {};
    const c = CHAR[id] || CHAR.pamuk;
    const nailHex = look.nails ? color(look.nails).hex : '#ffe9ef';
    const hand = cx => `<circle cx="${cx}" cy="244" r="17" fill="${c.face}" stroke="${c.line}" stroke-width="3"/>`
      + [-8, 0, 8].map(dx => `<ellipse cx="${cx + dx}" cy="232" rx="3.6" ry="4.8" fill="${nailHex}" stroke="#e7aac2" stroke-width="1"/>`).join('');
    const eyes = mood === 'joy'
      ? `<path d="M90 110 Q98 100 106 110 M134 110 Q142 100 150 110" fill="none" stroke="#3a2840" stroke-width="5" stroke-linecap="round"/>`
      : `<ellipse cx="98" cy="110" rx="7" ry="9" fill="#3a2840"/><ellipse cx="142" cy="110" rx="7" ry="9" fill="#3a2840"/><circle cx="100.5" cy="106" r="2.6" fill="#fff"/><circle cx="144.5" cy="106" r="2.6" fill="#fff"/>`;
    const nose = id === 'pamuk' ? `<path d="M115 122 L125 122 L120 128Z" fill="#ff9cc0"/>` : '';
    const paint = look.paint ? PAINT[look.paint].draw(84, 134, 12) : '';
    const clips = (look.clips || []).map((k, i) => {
      const a = CLIP_ANGLES[i % CLIP_ANGLES.length] * Math.PI / 180;
      const x = 120 + 60 * Math.cos(a), y = 112 + 60 * Math.sin(a);
      return `<g class="clip" data-i="${i}">${CLIP[k].draw(x, y, 15)}</g>`;
    }).join('');

    return `<svg class="char" viewBox="0 0 240 300" role="img" aria-label="karakter">
      ${backLayer(id, c)}
      <path d="M80 184 Q120 172 160 184 L202 292 Q120 306 38 292Z" fill="${c.dress}"/>
      <path d="M60 252 Q120 266 180 252" fill="none" stroke="${c.dress2}" stroke-width="6" stroke-linecap="round"/>
      <path d="M86 196 Q62 214 54 236 M154 196 Q178 214 186 236" fill="none" stroke="${c.dress2}" stroke-width="18" stroke-linecap="round"/>
      ${hand(50)}${hand(190)}
      <circle cx="120" cy="112" r="62" fill="${c.face}" stroke="${c.line}" stroke-width="3"/>
      ${frontLayer(id)}
      <ellipse cx="88" cy="132" rx="12" ry="7" fill="#ff8fb8" opacity="0.35"/><ellipse cx="152" cy="132" rx="12" ry="7" fill="#ff8fb8" opacity="0.35"/>
      ${eyes}${nose}${mouth(mood)}${paint}${clips}
    </svg>`;
  }

  function bottle(hex) {
    return `<svg class="ico" viewBox="0 0 40 60"><rect x="14" y="3" width="12" height="18" rx="3" fill="#5b3a6b"/><rect x="7" y="19" width="26" height="36" rx="10" fill="${hex}" stroke="#fff" stroke-width="2"/><rect x="12" y="25" width="5" height="18" rx="2.5" fill="#fff" opacity="0.5"/></svg>`;
  }
  const clipIcon = k => `<svg class="ico" viewBox="0 0 40 40">${CLIP[k].draw(20, 20, 16)}</svg>`;
  const paintIcon = k => `<svg class="ico" viewBox="0 0 40 40">${PAINT[k].draw(20, 20, 15)}</svg>`;
  function beadIcon(id) {
    if (!id) return `<svg class="ico" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="#e7a3c4" stroke-width="2.5" stroke-dasharray="5 4"/><text x="20" y="27" text-anchor="middle" font-size="18" font-weight="800" fill="#e7a3c4">?</text></svg>`;
    const b = bead(id);
    return `<svg class="ico" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${b.hex}" stroke="${id === 'beyaz' ? '#b9a2c9' : '#fff'}" stroke-width="${id === 'beyaz' ? 3 : 2.5}"/><circle cx="15" cy="14" r="4" fill="#fff" opacity="0.6"/></svg>`;
  }

  return { CHAR, COLORS, BEADS, CLIP, PAINT, color, bead, character, bottle, clipIcon, paintIcon, beadIcon };
})();
