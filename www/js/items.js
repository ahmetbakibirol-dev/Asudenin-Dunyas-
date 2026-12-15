// Oyun nesneleri: balon, balık, mantar, pasta, deniz kabuğu, çan, şekiller, nilüfer, ağaç...
AD.items = (function () {
  const A = AD.art, f1 = A.f1, dk = A.dark, lt = A.light;
  const svg = (vb, body, cls) => `<svg class="${cls || 'ico'}" viewBox="${vb}">${body}</svg>`;
  // Hazır resim varsa aynı kutuda (viewBox) onu göster; yoksa null döner ve çizim kullanılır.
  const pic = (key, vb, cls, extra) => {
    const src = AD.asset(key);
    if (!src) return null;
    const v = vb.split(' ').map(Number);
    return svg(vb, `<image href="${src}" x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" preserveAspectRatio="xMidYMid meet"/>${extra || ''}`, cls);
  };

  function balloon(hex) {
    const u = A.uid();
    return svg('0 0 60 100', `<defs><radialGradient id="${u}" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="${lt(hex, 0.55)}"/><stop offset=".6" stop-color="${hex}"/><stop offset="1" stop-color="${dk(hex, 0.18)}"/></radialGradient></defs>
      <path d="M30 66 Q26 80 32 88 Q38 96 30 100" fill="none" stroke="#b9a2c9" stroke-width="1.6"/>
      <ellipse cx="30" cy="32" rx="25" ry="30" fill="url(#${u})" stroke="${dk(hex, 0.25)}" stroke-width="1.5"/>
      <path d="M26 61 L34 61 L32 67 L28 67Z" fill="${dk(hex, 0.15)}"/>
      <ellipse cx="20" cy="20" rx="6" ry="9" fill="#fff" opacity=".55" transform="rotate(-20 20 20)"/>`, 'ico balloon-ico');
  }

  function fish(hex) {
    const u = A.uid();
    return svg('0 0 100 64', `<defs><linearGradient id="${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${lt(hex, 0.35)}"/><stop offset="1" stop-color="${dk(hex, 0.1)}"/></linearGradient></defs>
      <path d="M78 32 L98 14 Q94 32 98 50Z" fill="${dk(hex, 0.05)}" stroke="${dk(hex, 0.3)}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="46" cy="32" rx="36" ry="24" fill="url(#${u})" stroke="${dk(hex, 0.3)}" stroke-width="2"/>
      <path d="M40 10 Q52 0 62 12" fill="${dk(hex, 0.05)}" stroke="${dk(hex, 0.3)}" stroke-width="2"/>
      <path d="M50 22 Q58 32 50 42 M60 20 Q68 32 60 44" fill="none" stroke="${lt(hex, 0.5)}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="26" cy="27" r="8" fill="#fff"/><circle cx="24" cy="28" r="5" fill="#2a1830"/><circle cx="22" cy="26" r="1.8" fill="#fff"/>
      <path d="M14 38 Q18 42 22 39" fill="none" stroke="#a52650" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="30" cy="40" rx="5" ry="3" fill="#ff8fb8" opacity=".5"/>`, 'ico fish-ico');
  }

  function mushroom(hex) {
    const u = A.uid();
    return svg('0 0 80 80', `<defs><radialGradient id="${u}" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="${lt(hex, 0.35)}"/><stop offset="1" stop-color="${dk(hex, 0.12)}"/></radialGradient></defs>
      <path d="M28 44 Q26 70 32 76 L48 76 Q54 70 52 44Z" fill="#fff6e8" stroke="#e1c9a8" stroke-width="2"/>
      <path d="M6 46 Q8 8 40 6 Q72 8 74 46 Q40 54 6 46Z" fill="url(#${u})" stroke="${dk(hex, 0.25)}" stroke-width="2"/>
      <circle cx="26" cy="26" r="6" fill="#fff" opacity=".9"/><circle cx="48" cy="18" r="5" fill="#fff" opacity=".9"/><circle cx="58" cy="34" r="4.5" fill="#fff" opacity=".9"/><circle cx="18" cy="40" r="3.5" fill="#fff" opacity=".9"/>
      <circle cx="35" cy="62" r="2" fill="#2a1830"/><circle cx="45" cy="62" r="2" fill="#2a1830"/><path d="M37 67 Q40 70 43 67" fill="none" stroke="#a52650" stroke-width="1.6" stroke-linecap="round"/>`, 'ico mush-ico');
  }

  function strawberry() {
    const p = pic('obj-cilek', '0 0 40 44'); if (p) return p;
    return svg('0 0 40 44', `<path d="M20 42 Q4 30 6 16 Q8 8 20 10 Q32 8 34 16 Q36 30 20 42Z" fill="#ef3b4b" stroke="#c02436" stroke-width="1.6"/>
      ${[[13, 18], [20, 16], [27, 18], [15, 26], [25, 26], [20, 33]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="1.2" ry="1.8" fill="#ffe36b"/>`).join('')}
      <path d="M10 12 L16 6 L20 10 L24 4 L26 10 L32 8 L28 14 Q20 16 12 14Z" fill="#3fbf5f" stroke="#2a9447" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="13" cy="20" rx="2" ry="4" fill="#fff" opacity=".4"/>`);
  }
  function candle(col) {
    const p = !col && pic('obj-mum', '0 0 24 60'); if (p) return p;
    col = col || '#7cc4ff';
    return svg('0 0 24 60', `<path d="M12 2 Q20 12 12 20 Q4 12 12 2Z" fill="#ffcf3f" stroke="#f29a1f" stroke-width="1.4"/><path d="M12 8 Q15 13 12 17 Q9 13 12 8Z" fill="#fff6c9"/>
      <rect x="11" y="18" width="2" height="5" fill="#5b3a6b"/><rect x="6" y="22" width="12" height="36" rx="3" fill="${col}" stroke="${dk(col, 0.25)}" stroke-width="1.4"/>
      <path d="M6 30 L18 26 M6 40 L18 36 M6 50 L18 46" stroke="#fff" stroke-width="2.5" opacity=".7"/>`);
  }
  function cream() {
    const p = pic('obj-krema', '0 0 50 50'); if (p) return p;
    return svg('0 0 50 50', `<path d="M8 40 Q2 30 14 28 Q10 18 24 18 Q24 6 32 10 Q40 14 34 20 Q46 22 40 30 Q50 34 42 42Z" fill="#fff7fb" stroke="#f1bfd6" stroke-width="2"/><path d="M16 34 Q26 30 34 34" stroke="#f9d7e6" stroke-width="2" fill="none"/>`);
  }
  function crownIcon() {
    const p = pic('obj-tac', '80 10 80 62'); if (p) return p;
    const u = A.uid();
    return svg('80 10 80 62', `<defs><linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffcf3f"/><stop offset="1" stop-color="#e79a12"/></linearGradient></defs>`
      + `<path d="M88 60 L92 28 L107 44 L120 18 L133 44 L148 28 L152 60Z" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5" stroke-linejoin="round"/><rect x="86" y="54" width="68" height="11" rx="5" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5"/><circle cx="120" cy="40" r="5.5" fill="#ff4f8b" stroke="#fff" stroke-width="1.5"/>`);
  }

  // Pasta: c = { cream, berries, candles, crown }
  function cake(c) {
    const u = A.uid();
    let s = `<defs><linearGradient id="${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd9b0"/><stop offset="1" stop-color="#e8a66a"/></linearGradient>
      <linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffcf3f"/><stop offset="1" stop-color="#e79a12"/></linearGradient></defs>
      <ellipse cx="150" cy="226" rx="128" ry="18" fill="#fff" stroke="#e6cfe0" stroke-width="3"/>
      <ellipse cx="150" cy="222" rx="104" ry="12" fill="#5a3557" opacity=".1"/>
      <path d="M50 140 L50 214 Q150 236 250 214 L250 140Z" fill="url(#${u})" stroke="#c98446" stroke-width="3"/>
      <path d="M50 176 Q150 198 250 176" fill="none" stroke="#ff9cc6" stroke-width="10"/>
      <ellipse cx="150" cy="140" rx="100" ry="24" fill="#ffe5c4" stroke="#c98446" stroke-width="3"/>`;
    if (c.cream) {
      s += `<ellipse cx="150" cy="138" rx="102" ry="25" fill="#fff4fa" stroke="#f1bfd6" stroke-width="3"/>`;
      for (let i = 0; i < 9; i++) {
        const x = 56 + i * 23.5;
        s += `<path d="M${x - 10} 146 Q${x} ${168 + (i % 2) * 6} ${x + 10} 146" fill="#fff4fa" stroke="#f1bfd6" stroke-width="2.5"/>`;
      }
    }
    // Çilek ve mumların yerleri
    const BER = [[84, 140], [216, 140], [120, 152], [180, 152], [100, 128], [200, 128], [150, 158], [150, 124]];
    const CAN = [[124, 132], [176, 132], [150, 140], [104, 140], [196, 140], [138, 120]];
    for (let i = 0; i < Math.min(c.candles || 0, CAN.length); i++) {
      const [x, y] = CAN[i], col = ['#7cc4ff', '#ff8fc8', '#b57cff', '#7fe0a0', '#ffd84a', '#ff9a6b'][i];
      s += `<g class="cn"><rect x="${x - 5}" y="${y - 42}" width="10" height="42" rx="3" fill="${col}" stroke="${dk(col, 0.25)}" stroke-width="1.4"/><path d="M${x - 5} ${y - 30} L${x + 5} ${y - 34} M${x - 5} ${y - 18} L${x + 5} ${y - 22}" stroke="#fff" stroke-width="2.5" opacity=".7"/><path d="M${x} ${y - 62} Q${x + 7} ${y - 52} ${x} ${y - 44} Q${x - 7} ${y - 52} ${x} ${y - 62}Z" fill="#ffcf3f" stroke="#f29a1f" stroke-width="1.4" class="flame"/></g>`;
    }
    for (let i = 0; i < Math.min(c.berries || 0, BER.length); i++) {
      const [x, y] = BER[i];
      s += `<g transform="translate(${x - 12} ${y - 22}) scale(.6)"><path d="M20 42 Q4 30 6 16 Q8 8 20 10 Q32 8 34 16 Q36 30 20 42Z" fill="#ef3b4b" stroke="#c02436" stroke-width="2"/><path d="M10 12 L16 6 L20 10 L24 4 L26 10 L32 8 L28 14 Q20 16 12 14Z" fill="#3fbf5f"/><ellipse cx="13" cy="20" rx="2" ry="4" fill="#fff" opacity=".45"/>${[[13, 18], [27, 18], [20, 28]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="1.3" ry="2" fill="#ffe36b"/>`).join('')}</g>`;
    }
    if (c.crown) {
      s += `<g transform="translate(150 96) scale(.8) translate(-120 -42)"><path d="M88 60 L92 28 L107 44 L120 18 L133 44 L148 28 L152 60Z" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5" stroke-linejoin="round"/><rect x="86" y="54" width="68" height="11" rx="5" fill="url(#${u}g)" stroke="#d48a0c" stroke-width="2.5"/><circle cx="120" cy="40" r="5.5" fill="#ff4f8b" stroke="#fff" stroke-width="1.5"/></g>`;
    }
    return svg('0 40 300 210', s, 'cake-svg');
  }

  function shell(hex) {
    const p = pic('obj-deniz-kabugu', '0 0 100 100'); if (p) return p;
    hex = hex || '#ffc4d6';
    let r = '';
    for (let i = 0; i < 7; i++) r += `<path d="M50 84 L${14 + i * 12} ${26 + Math.abs(3 - i) * 5}" stroke="${dk(hex, 0.2)}" stroke-width="2.4" stroke-linecap="round"/>`;
    return svg('0 0 100 100', `<path d="M50 88 Q14 78 10 40 Q14 12 50 10 Q86 12 90 40 Q86 78 50 88Z" fill="${hex}" stroke="${dk(hex, 0.28)}" stroke-width="3"/>${r}
      <path d="M34 86 Q50 100 66 86Z" fill="${dk(hex, 0.08)}" stroke="${dk(hex, 0.28)}" stroke-width="2.5"/><ellipse cx="34" cy="28" rx="8" ry="5" fill="#fff" opacity=".5"/>`);
  }

  function bell(hex) {
    const u = A.uid();
    return svg('0 0 80 90', `<defs><linearGradient id="${u}" x1="0" x2="1"><stop offset="0" stop-color="${lt(hex, 0.45)}"/><stop offset=".6" stop-color="${hex}"/><stop offset="1" stop-color="${dk(hex, 0.18)}"/></linearGradient></defs>
      <circle cx="40" cy="8" r="6" fill="none" stroke="${dk(hex, 0.3)}" stroke-width="3"/>
      <path d="M40 12 Q16 14 16 46 Q16 62 6 72 L74 72 Q64 62 64 46 Q64 14 40 12Z" fill="url(#${u})" stroke="${dk(hex, 0.3)}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="4" y="70" width="72" height="8" rx="4" fill="${dk(hex, 0.1)}" stroke="${dk(hex, 0.3)}" stroke-width="2"/>
      <circle cx="40" cy="84" r="6" fill="${dk(hex, 0.25)}"/><ellipse cx="28" cy="36" rx="4" ry="12" fill="#fff" opacity=".45"/>`);
  }

  // Şekiller: daire, kare, üçgen, yıldız, kalp, dikdörtgen
  const SHAPES = [
    { id: 'daire', tr: 'daire', en: 'circle' }, { id: 'kare', tr: 'kare', en: 'square' },
    { id: 'ucgen', tr: 'üçgen', en: 'triangle' }, { id: 'yildiz', tr: 'yıldız', en: 'star' },
    { id: 'kalp', tr: 'kalp', en: 'heart' }, { id: 'dikdortgen', tr: 'dikdörtgen', en: 'rectangle' }
  ];
  function shapePath(id) {
    return {
      daire: '<circle cx="50" cy="50" r="38"/>',
      kare: '<rect x="14" y="14" width="72" height="72" rx="6"/>',
      ucgen: '<path d="M50 10 L90 86 L10 86Z" stroke-linejoin="round"/>',
      yildiz: `<path d="${A.starPath(50, 54, 44, 0.45)}" stroke-linejoin="round"/>`,
      kalp: '<path d="M50 88 C10 60 6 26 30 18 C42 14 50 24 50 30 C50 24 58 14 70 18 C94 26 90 60 50 88Z"/>',
      dikdortgen: '<rect x="6" y="26" width="88" height="48" rx="6"/>'
    }[id];
  }
  function shape(id, hex, shadow) {
    const fill = shadow ? '#5a3557' : hex;
    const g = `<g fill="${fill}" ${shadow ? 'opacity=".55"' : `stroke="${dk(hex, 0.25)}" stroke-width="3"`}>${shapePath(id)}</g>`;
    return svg('0 0 100 100', g + (shadow ? '' : `<ellipse cx="34" cy="32" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-25 34 32)"/>`));
  }

  function lilypad(n, active) {
    const p = pic('obj-nilufer', '0 0 120 80', 'ico pad-ico', `${active ? '<ellipse cx="52" cy="54" rx="50" ry="24" fill="#fff8a8" opacity=".5"/>' : ''}<text x="50" y="66" text-anchor="middle" font-size="36" font-weight="900" fill="#fff" stroke="#2c8f50" stroke-width="5" paint-order="stroke" font-family="Nunito, sans-serif">${n}</text>`); if (p) return p;
    return svg('0 0 120 80', `<ellipse cx="60" cy="44" rx="56" ry="30" fill="#0d6b55" opacity=".25"/>
      <path d="M60 40 L114 34 Q110 66 60 72 Q8 70 6 40 Q10 10 60 8 Q100 10 112 26Z" fill="${active ? '#7fe39b' : '#4cc173'}" stroke="#2c8f50" stroke-width="3"/>
      <path d="M60 40 L30 22 M60 40 L28 56 M60 40 L80 64" stroke="#2c8f50" stroke-width="1.6" opacity=".5"/>
      <text x="60" y="54" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" stroke="#2c8f50" stroke-width="2" font-family="Nunito, sans-serif">${n}</text>`, 'ico pad-ico');
  }

  function tree(hide) {
    const p = pic('obj-agac', '0 0 120 160', 'ico tree-ico'); if (p) return p;
    return svg('0 0 120 160', `<rect x="50" y="96" width="20" height="60" rx="6" fill="#9c6a45" stroke="#6e4528" stroke-width="2.5"/>
      <circle cx="60" cy="56" r="44" fill="#4fbf6b" stroke="#2f8d48" stroke-width="3"/><circle cx="30" cy="80" r="26" fill="#45b161" stroke="#2f8d48" stroke-width="3"/><circle cx="90" cy="80" r="26" fill="#45b161" stroke="#2f8d48" stroke-width="3"/>
      <circle cx="46" cy="40" r="10" fill="#7fdc92" opacity=".6"/><circle cx="76" cy="58" r="4" fill="#ff6f8f"/><circle cx="40" cy="70" r="4" fill="#ff6f8f"/><circle cx="66" cy="30" r="4" fill="#ff6f8f"/>`, 'ico tree-ico');
  }
  function bush() {
    const p = pic('obj-cali', '0 0 140 90', 'ico bush-ico'); if (p) return p;
    return svg('0 0 140 90', `<ellipse cx="70" cy="84" rx="64" ry="6" fill="#2f8d48" opacity=".25"/><circle cx="36" cy="54" r="30" fill="#5ccc77" stroke="#2f8d48" stroke-width="3"/><circle cx="72" cy="40" r="36" fill="#55c470" stroke="#2f8d48" stroke-width="3"/><circle cx="106" cy="56" r="28" fill="#5ccc77" stroke="#2f8d48" stroke-width="3"/>
      <circle cx="58" cy="30" r="9" fill="#8ee3a0" opacity=".6"/>${A.flower(40, 50, 8, '#ff8fc8')}${A.flower(96, 44, 8, '#ffd84a')}`, 'ico bush-ico');
  }
  function basket(label) {
    const p = !label && pic('obj-sepet', '0 0 120 90', 'ico basket-ico'); if (p) return p;
    return svg('0 0 120 90', `<path d="M10 34 L110 34 L98 84 L22 84Z" fill="#e0a868" stroke="#a8713c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M16 50 L104 50 M18 66 L102 66 M40 34 L44 84 M60 34 L60 84 M80 34 L76 84" stroke="#a8713c" stroke-width="2" opacity=".6"/>
      <path d="M24 34 Q60 -6 96 34" fill="none" stroke="#a8713c" stroke-width="5"/>${label || ''}`, 'ico basket-ico');
  }

  // Emoji kartı (yiyecek, hayvan vb. için)
  const emo = (e, cls) => `<span class="emo ${cls || ''}">${e}</span>`;

  return { balloon, fish, mushroom, strawberry, candle, cream, crownIcon, cake, shell, bell, SHAPES, shape, lilypad, tree, bush, basket, emo };
})();
