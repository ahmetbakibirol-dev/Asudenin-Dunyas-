// Mekân arka planları ve haritadaki yapı çizimleri.
AD.scenes = (function () {
  const A = AD.art, dk = A.dark, lt = A.light;

  // ---------- Yardımcılar ----------
  const cloud = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o || 1}"><ellipse cx="0" cy="10" rx="70" ry="24" fill="#fff"/><circle cx="-30" cy="0" r="30" fill="#fff"/><circle cx="10" cy="-12" r="38" fill="#fff"/><circle cx="44" cy="2" r="26" fill="#fff"/></g>`;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-10" width="20" height="60" rx="6" fill="#9c6a45"/><circle cx="0" cy="-40" r="44" fill="${c || '#4fbf6b'}"/><circle cx="-30" cy="-14" r="28" fill="${dk(c || '#4fbf6b', 0.06)}"/><circle cx="30" cy="-14" r="28" fill="${dk(c || '#4fbf6b', 0.06)}"/><circle cx="-14" cy="-56" r="12" fill="#fff" opacity=".18"/></g>`;
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="0" width="14" height="30" fill="#8a5a3a"/><path d="M0 -110 L44 -30 L-44 -30Z M0 -80 L52 4 L-52 4Z" fill="#3fae69"/><path d="M0 -110 L14 -84 L-6 -78Z" fill="#fff" opacity=".2"/></g>`;
  const fl = (x, y, r, c) => A.flower(x, y, r, c);
  const flowers = (y0, y1, n, cols, seed) => {
    let s = '', k = seed || 7;
    for (let i = 0; i < n; i++) {
      k = (k * 9301 + 49297) % 233280;
      const x = (k / 233280) * 1600; k = (k * 9301 + 49297) % 233280;
      const y = y0 + (k / 233280) * (y1 - y0);
      s += fl(x.toFixed(0), y.toFixed(0), 9 + (i % 3) * 3, cols[i % cols.length]);
    }
    return s;
  };
  const sparkles = (n, y0, y1, col, seed) => {
    let s = '', k = seed || 3;
    for (let i = 0; i < n; i++) {
      k = (k * 9301 + 49297) % 233280; const x = (k / 233280) * 1600;
      k = (k * 9301 + 49297) % 233280; const y = y0 + (k / 233280) * (y1 - y0);
      s += `<path d="${A.starPath(x, y, 6 + (i % 3) * 3, 0.3)}" fill="${col || '#fff'}" opacity=".8" class="twk" style="animation-delay:${(i % 5) * 0.4}s"/>`;
    }
    return s;
  };
  const wrap = (defs, body) => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
  const lg = (id, a, b, c) => `<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${a}"/>${c ? `<stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>` : `<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;

  // ---------- Arka planlar ----------
  const SCENES = {
    map() {
      return wrap(lg('sky', '#bfe8ff', '#eaf8ff') + lg('gr', '#bdeeb0', '#8fd889') + lg('rv', '#9fdcff', '#5fb6f0'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>
        ${cloud(200, 90, 1)}${cloud(760, 60, 0.8)}${cloud(1380, 110, 1.1)}
        <path d="M0 260 Q300 170 620 250 Q900 160 1200 240 Q1420 190 1600 230 L1600 1000 L0 1000Z" fill="#a8e29c"/>
        <path d="M0 330 Q400 250 800 320 Q1200 250 1600 320 L1600 1000 L0 1000Z" fill="url(#gr)"/>
        <path d="M-20 980 Q300 760 560 820 Q820 880 900 700 Q960 560 1260 560 Q1460 560 1620 480 L1620 540 Q1460 620 1270 620 Q1010 620 960 730 Q880 930 560 880 Q320 830 40 1010Z" fill="url(#rv)" opacity=".85"/>
        ${tree(90, 420, 0.8)}${tree(1520, 420, 0.9, '#5cc47a')}${pine(330, 330, 0.7)}${pine(1290, 330, 0.65)}${tree(1530, 880, 0.9)}${tree(60, 760, 0.7, '#5cc47a')}
        ${flowers(380, 980, 40, ['#ff8fc8', '#ffd84a', '#b57cff', '#ffffff', '#ff6f8f'], 11)}`);
    },
    saray() {
      let arches = '';
      for (let i = 0; i < 4; i++) {
        const x = 120 + i * 400;
        arches += `<path d="M${x} 760 L${x} 330 Q${x + 120} 160 ${x + 240} 330 L${x + 240} 760Z" fill="#fff4fa" stroke="#f3c2db" stroke-width="10"/>
          <path d="M${x + 30} 740 L${x + 30} 350 Q${x + 120} 220 ${x + 210} 350 L${x + 210} 740Z" fill="url(#win)"/>
          <path d="M${x + 120} 250 L${x + 120} 740 M${x + 30} 480 L${x + 210} 480" stroke="#f3c2db" stroke-width="8"/>`;
      }
      return wrap(lg('wall', '#ffd9ec', '#ffc2df') + lg('win', '#d8f2ff', '#fff2fb') + lg('fl', '#f7b6d4', '#e991bd'),
        `<rect width="1600" height="1000" fill="url(#wall)"/>
        ${Array.from({ length: 17 }, (_, i) => `<rect x="${i * 100}" y="0" width="50" height="1000" fill="#fff" opacity=".12"/>`).join('')}
        ${arches}
        <rect y="760" width="1600" height="240" fill="url(#fl)"/>
        ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 200} 760 L${i * 200 + 100} 1000" stroke="#fff" stroke-width="3" opacity=".25"/>`).join('')}
        <path d="M500 1000 Q560 820 800 820 Q1040 820 1100 1000Z" fill="#c9386f" opacity=".85"/><path d="M540 1000 Q600 850 800 850 Q1000 850 1060 1000" fill="none" stroke="#ffd84a" stroke-width="8"/>
        <g transform="translate(800 70)"><path d="M0 -70 L0 0" stroke="#d6a52a" stroke-width="6"/><path d="M-130 30 Q0 90 130 30" fill="none" stroke="#ffcf3f" stroke-width="10"/>
        ${[-110, -55, 0, 55, 110].map(x => `<path d="M${x} ${30 + (x * x) / 600} l-9 30 l9 14 l9 -14z" fill="#e8f6ff" stroke="#9fc8e6" stroke-width="2"/>`).join('')}<circle r="20" fill="#ffcf3f"/></g>
        ${sparkles(18, 60, 700, '#fff')}`);
    },
    gol() {
      return wrap(lg('sky', '#c6ecff', '#fff3fa') + lg('wt', '#8fd6ff', '#3f9fe0'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>${cloud(250, 120, 1)}${cloud(1250, 90, 0.9)}
        <path d="M0 420 Q400 300 800 400 Q1200 300 1600 410 L1600 1000 L0 1000Z" fill="#a8e29c"/>
        ${pine(140, 420, 0.8)}${pine(260, 440, 0.6)}${tree(1460, 450, 0.9)}${tree(1340, 470, 0.6, '#5cc47a')}
        <ellipse cx="800" cy="740" rx="900" ry="330" fill="url(#wt)"/>
        ${Array.from({ length: 10 }, (_, i) => `<path d="M${100 + i * 150} ${600 + (i % 3) * 90} q30 -12 60 0" fill="none" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>`).join('')}
        ${[[80, 560], [1520, 580], [40, 700], [1560, 760]].map(p => `<g transform="translate(${p[0]} ${p[1]})">${[-14, 0, 14].map(d => `<path d="M${d} 0 Q${d - 6} -80 ${d + 4} -150" fill="none" stroke="#3f9a4f" stroke-width="7"/><ellipse cx="${d + 4}" cy="-150" rx="8" ry="22" fill="#9a6440"/>`).join('')}</g>`).join('')}
        <g transform="translate(1180 560)"><ellipse cx="0" cy="20" rx="70" ry="14" fill="#2f7fc0" opacity=".3"/><path d="M-60 0 Q-60 30 0 30 Q60 30 60 0 Q30 -20 0 -10 Q-20 -40 -10 -70 Q0 -90 14 -80 Q4 -60 10 -30 Q40 -30 60 0Z" fill="#fff" stroke="#d6e2ef" stroke-width="4"/><path d="M14 -80 L30 -76 L16 -70Z" fill="#ffa53b"/><circle cx="8" cy="-76" r="3" fill="#2a1830"/></g>`);
    },
    orman() {
      return wrap(lg('sky', '#d7f5e0', '#f5fff6') + lg('gr', '#8fd889', '#5cba6c'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>
        ${[100, 300, 520, 760, 1000, 1240, 1480].map((x, i) => pine(x, 520, 1.2 + (i % 2) * 0.3)).join('')}
        <path d="M0 560 Q400 500 800 560 Q1200 500 1600 560 L1600 1000 L0 1000Z" fill="url(#gr)"/>
        ${[180, 640, 1120, 1450].map((x, i) => tree(x, 640, 1.3 - (i % 2) * 0.2, i % 2 ? '#45b161' : '#3fa65a')).join('')}
        ${Array.from({ length: 8 }, (_, i) => `<path d="M${100 + i * 200} 0 L${40 + i * 200} 1000 L${160 + i * 200} 1000Z" fill="#fff" opacity=".07"/>`).join('')}
        ${flowers(700, 990, 30, ['#ff8fc8', '#ffffff', '#ffd84a', '#b57cff'], 5)}`);
    },
    cicek() {
      return wrap(lg('sky', '#ffe1f0', '#fff8fc') + lg('gr', '#b9eaa7', '#86d47d'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>${cloud(300, 110, 0.9)}${cloud(1300, 140, 1)}
        <g transform="translate(800 520)" opacity=".85">${building('cicek', 5.2, true)}</g>
        <path d="M0 640 Q400 580 800 640 Q1200 580 1600 640 L1600 1000 L0 1000Z" fill="url(#gr)"/>
        ${Array.from({ length: 18 }, (_, i) => `<g transform="translate(${40 + i * 90} ${700 + (i % 3) * 30})"><path d="M0 0 L0 80" stroke="#3f9a4f" stroke-width="6"/>${fl(0, 0, 22, ['#ff6f8f', '#ffd84a', '#ff8fc8', '#b57cff', '#ff9a6b'][i % 5])}</g>`).join('')}
        ${flowers(860, 1000, 30, ['#ff8fc8', '#fff', '#ffd84a'], 21)}`);
    },
    bulut() {
      return wrap(lg('sky', '#b8d9ff', '#ffe6f5'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>
        <g opacity=".5">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-200 + i * 40} 900 A900 900 0 0 1 ${1800 - i * 40} 900" fill="none" stroke="${['#ff8fa8', '#ffc078', '#ffe680', '#a8e6a0', '#9fd0ff', '#c9a8ff'][i]}" stroke-width="40"/>`).join('')}</g>
        ${cloud(200, 200, 1.4)}${cloud(1400, 240, 1.3)}${cloud(800, 120, 0.9, 0.8)}
        <g transform="translate(800 560)">${building('bulut', 5, true)}</g>
        ${cloud(100, 880, 2.6)}${cloud(600, 940, 2.4)}${cloud(1100, 900, 2.6)}${cloud(1550, 930, 2.4)}
        ${sparkles(20, 40, 700, '#fff', 9)}`);
    },
    peri() {
      return wrap(lg('sky', '#4b3a8f', '#b48ae6', '#ffc6e6'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>${sparkles(40, 20, 600, '#fff6c9', 4)}
        <circle cx="1350" cy="160" r="80" fill="#fff6c9" opacity=".9"/><circle cx="1380" cy="140" r="80" fill="url(#sky)" opacity=".0"/>
        <g transform="translate(800 640)">${building('peri', 6, true)}</g>
        <path d="M0 760 Q400 700 800 760 Q1200 700 1600 760 L1600 1000 L0 1000Z" fill="#7a5bc0"/>
        <path d="M0 820 Q400 770 800 830 Q1200 770 1600 830 L1600 1000 L0 1000Z" fill="#9b7ad8"/>
        ${flowers(830, 990, 24, ['#ffd1f0', '#fff6c9', '#c9b3ff'], 13)}`);
    },
    lily() {
      return wrap(lg('sky', '#cdeaff', '#fffbe8') + lg('gr', '#a8e29c', '#7fcf78'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>${cloud(240, 120, 1)}${cloud(1340, 100, 0.9)}
        <path d="M0 520 L1600 520 L1600 1000 L0 1000Z" fill="url(#gr)"/>
        ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 180 - 20}" y="430" width="170" height="130" rx="40" fill="#3f9a5a"/><rect x="${i * 180}" y="440" width="40" height="20" rx="10" fill="#fff" opacity=".15"/>`).join('')}
        <g transform="translate(800 420)"><path d="M-160 140 L-160 -40 Q0 -200 160 -40 L160 140" fill="none" stroke="#fff" stroke-width="18"/>${[-130, -80, -20, 40, 100, 140].map((x, i) => fl(x, -60 - Math.abs(x) * -0.3 - 40 + (i % 2) * 20, 18, ['#ff8fc8', '#fff', '#ffd84a'][i % 3])).join('')}</g>
        ${flowers(600, 1000, 46, ['#ffffff', '#ffd84a', '#ff8fc8'], 17)}
        <g transform="translate(1260 760)"><ellipse cx="0" cy="70" rx="120" ry="16" fill="#2f7f3f" opacity=".3"/><rect x="-100" y="-10" width="200" height="16" rx="6" fill="#fff"/><rect x="-80" y="6" width="10" height="64" fill="#d6c2a8"/><rect x="70" y="6" width="10" height="64" fill="#d6c2a8"/><path d="M-30 -10 Q-30 -50 0 -50 Q30 -50 30 -10Z" fill="#ffb3d1" stroke="#e57aa8" stroke-width="4"/><path d="M30 -36 Q50 -36 46 -20 Q42 -12 30 -16" fill="none" stroke="#e57aa8" stroke-width="5"/></g>`);
    },
    deniz() {
      return wrap(lg('sea', '#7fe0f0', '#2f8fd0', '#1f5fa8') + lg('sand', '#ffe7b8', '#f2cf8a'),
        `<rect width="1600" height="1000" fill="url(#sea)"/>
        ${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 260} 0 L${i * 260 - 120} 1000 L${i * 260 + 40} 1000Z" fill="#fff" opacity=".07"/>`).join('')}
        <path d="M0 820 Q400 760 800 820 Q1200 760 1600 820 L1600 1000 L0 1000Z" fill="url(#sand)"/>
        ${[100, 260, 1360, 1500, 640].map((x, i) => `<path d="M${x} 840 Q${x - 30} 740 ${x} 660 Q${x + 30} 580 ${x} ${520 - (i % 2) * 60}" fill="none" stroke="${i % 2 ? '#3fbf7f' : '#2fa36f'}" stroke-width="18" stroke-linecap="round"/>`).join('')}
        ${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 137) % 1600}" cy="${(i * 211) % 780}" r="${6 + (i % 4) * 4}" fill="none" stroke="#fff" stroke-width="3" opacity=".55" class="bub" style="animation-delay:${(i % 6) * 0.7}s"/>`).join('')}
        <g transform="translate(800 600)" opacity=".9">${building('deniz', 5, true)}</g>
        ${[[300, 880, '#ff9a8a'], [1200, 900, '#ffc4d6'], [900, 940, '#ffe08a']].map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(.6)"><path d="M0 -50 L12 -14 L50 -14 L20 8 L30 46 L0 24 L-30 46 L-20 8 L-50 -14 L-12 -14Z" fill="${p[2]}" stroke="${dk(p[2], 0.2)}" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}`);
    },
    cayir() {
      return wrap(lg('sky', '#bfe8ff', '#fff6ea') + lg('gr', '#b5e6a2', '#86d47d'),
        `<rect width="1600" height="1000" fill="url(#sky)"/>${cloud(260, 130, 1)}${cloud(1200, 90, 0.8)}
        <circle cx="1420" cy="140" r="70" fill="#ffe36b"/>
        <path d="M0 520 Q400 440 800 520 Q1200 440 1600 520 L1600 1000 L0 1000Z" fill="url(#gr)"/>
        <g transform="translate(330 560)">${building('cayir', 4.4, true)}</g>
        ${Array.from({ length: 12 }, (_, i) => `<rect x="${700 + i * 76}" y="620" width="14" height="90" rx="4" fill="#fff"/>`).join('')}<rect x="690" y="640" width="900" height="12" rx="6" fill="#fff"/><rect x="690" y="680" width="900" height="12" rx="6" fill="#fff"/>
        ${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${760 + i * 140} 800)"><path d="M0 0 Q-20 -40 0 -60 Q20 -40 0 0" fill="#4fbf6b"/><path d="M-6 0 L6 0 L0 40Z" fill="#ff9a3b"/></g>`).join('')}
        ${flowers(760, 1000, 30, ['#ff8fc8', '#ffd84a', '#ffffff'], 31)}`);
    },
    agac() {
      return wrap(lg('wall', '#f2d2a6', '#e0b47e') + lg('fl', '#c99060', '#a8713c'),
        `<rect width="1600" height="1000" fill="url(#wall)"/>
        ${Array.from({ length: 10 }, (_, i) => `<rect x="0" y="${i * 80}" width="1600" height="6" fill="#c99060" opacity=".45"/>`).join('')}
        <g transform="translate(1220 150)"><circle r="150" fill="#bfe8ff" stroke="#a8713c" stroke-width="22"/>${cloud(-30, -10, 0.6)}<path d="M-150 0 L150 0 M0 -150 L0 150" stroke="#a8713c" stroke-width="14"/></g>
        <rect y="780" width="1600" height="220" fill="url(#fl)"/>
        ${[[100, 300, '#ff8fc8'], [300, 260, '#ffd84a'], [500, 320, '#7cc4ff']].map(p => `<path d="M${p[0]} 0 L${p[0]} ${p[1]}" stroke="#7a5230" stroke-width="3"/><path d="M${p[0] - 30} ${p[1]} L${p[0] + 30} ${p[1]} L${p[0]} ${p[1] + 50}Z" fill="${p[2]}"/>`).join('')}
        <path d="M0 120 Q400 220 800 120 Q1200 20 1600 120" fill="none" stroke="#7a5230" stroke-width="4"/>
        ${Array.from({ length: 12 }, (_, i) => `<path d="M${60 + i * 130} ${140 + Math.sin(i) * 40} l-20 40 l40 0z" fill="${['#ff8fc8', '#ffd84a', '#7cc4ff', '#7fe0a0'][i % 4]}"/>`).join('')}
        <ellipse cx="800" cy="900" rx="420" ry="60" fill="#e05c8f" opacity=".7"/>`);
    },
    kutuphane() {
      let shelves = '';
      for (let s = 0; s < 2; s++) {
        const x0 = s ? 1040 : 40;
        shelves += `<rect x="${x0}" y="120" width="520" height="680" rx="14" fill="#a8713c"/>`;
        for (let r = 0; r < 4; r++) {
          const y = 150 + r * 165;
          shelves += `<rect x="${x0 + 20}" y="${y}" width="480" height="140" fill="#7a4f2a"/>`;
          let x = x0 + 30, k = s * 31 + r * 7;
          while (x < x0 + 480) {
            k = (k * 37 + 11) % 97;
            const w = 26 + (k % 4) * 8, h = 100 + (k % 5) * 8;
            const col = ['#ff8fc8', '#7cc4ff', '#ffd84a', '#b57cff', '#7fe0a0', '#ff9a6b'][k % 6];
            if (x + w > x0 + 495) break;
            shelves += `<rect x="${x}" y="${y + 140 - h}" width="${w}" height="${h}" rx="3" fill="${col}" stroke="${dk(col, 0.25)}" stroke-width="2"/><rect x="${x + 4}" y="${y + 150 - h}" width="${w - 8}" height="6" fill="#fff" opacity=".5"/>`;
            x += w + 4;
          }
        }
      }
      return wrap(lg('wall', '#ffe9d6', '#f6d3b8') + lg('fl', '#d8a77a', '#b98557'),
        `<rect width="1600" height="1000" fill="url(#wall)"/>${shelves}
        <path d="M640 800 L640 260 Q800 120 960 260 L960 800Z" fill="#cdeaff" stroke="#a8713c" stroke-width="16"/>${cloud(800, 380, 0.7)}
        <rect y="800" width="1600" height="200" fill="url(#fl)"/><ellipse cx="800" cy="900" rx="460" ry="60" fill="#b97cff" opacity=".55"/>`);
    }
  };

  function scene(id) { return AD.assetImg('bg-' + id, 'scene') || (SCENES[id] || SCENES.map)(); }

  // ---------- Harita yapıları (viewBox 0 0 120 120) ----------
  const roof = (x, y, w, h, c) => `<path d="M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}Z" fill="${c}" stroke="${dk(c, 0.25)}" stroke-width="2" stroke-linejoin="round"/>`;
  const flag = (x, y, c) => `<path d="M${x} ${y} L${x} ${y - 14}" stroke="#7a5230" stroke-width="1.6"/><path d="M${x} ${y - 14} L${x + 10} ${y - 10} L${x} ${y - 6}Z" fill="${c}"/>`;
  const tower = (x, y, w, h, wall, top) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${wall}" stroke="${dk(wall, 0.2)}" stroke-width="2"/>${roof(x, y - h, w + 6, w * 1.1, top)}<rect x="${x - 3}" y="${y - h + 10}" width="6" height="9" rx="3" fill="#8fd0ff" stroke="${dk(wall, 0.2)}" stroke-width="1"/>`;
  const door = (x, y, w, h, c) => `<path d="M${x - w / 2} ${y} L${x - w / 2} ${y - h + w / 2} Q${x} ${y - h - w / 4} ${x + w / 2} ${y - h + w / 2} L${x + w / 2} ${y}Z" fill="${c}" stroke="${dk(c, 0.25)}" stroke-width="1.6"/>`;

  const BUILD = {
    saray: () => `<ellipse cx="60" cy="110" rx="52" ry="7" fill="#5a3557" opacity=".15"/>
      ${tower(22, 108, 18, 56, '#ffd3e8', '#ff6fae')}${tower(98, 108, 18, 56, '#ffd3e8', '#ff6fae')}
      <rect x="30" y="54" width="60" height="54" fill="#ffe3f1" stroke="#e9a8c8" stroke-width="2"/>
      ${[34, 46, 58, 70, 82].map(x => `<rect x="${x - 4}" y="48" width="8" height="8" fill="#ffe3f1" stroke="#e9a8c8" stroke-width="1.5"/>`).join('')}
      ${tower(60, 64, 24, 36, '#ffd3e8', '#c97cff')}${flag(60, 13, '#ff4f8b')}${flag(22, 29, '#ffd84a')}${flag(98, 29, '#ffd84a')}
      ${door(60, 108, 18, 26, '#ff8fc0')}<circle cx="60" cy="40" r="5" fill="#ff8fc0" stroke="#fff" stroke-width="1.5"/>
      <rect x="38" y="70" width="8" height="12" rx="4" fill="#8fd0ff"/><rect x="74" y="70" width="8" height="12" rx="4" fill="#8fd0ff"/>`,
    bulut: () => `${cloud(60, 92, 0.62)}${tower(40, 82, 14, 36, '#efe6ff', '#9fd0ff')}${tower(80, 82, 14, 36, '#efe6ff', '#9fd0ff')}
      <rect x="44" y="50" width="32" height="34" fill="#f6f0ff" stroke="#c8b5ee" stroke-width="2"/>${roof(60, 50, 38, 26, '#c9a8ff')}${door(60, 84, 12, 18, '#c9a8ff')}${cloud(30, 100, 0.4)}${cloud(92, 102, 0.42)}`,
    orman: () => `<ellipse cx="60" cy="110" rx="52" ry="7" fill="#2f7f3f" opacity=".2"/>${pine(34, 92, 0.55)}${pine(86, 92, 0.6)}${tree(60, 88, 0.62)}`,
    cicek: () => `<ellipse cx="60" cy="110" rx="52" ry="7" fill="#5a3557" opacity=".15"/>
      ${tower(28, 106, 16, 50, '#fff0e0', '#ff6f8f')}${tower(92, 106, 16, 50, '#fff0e0', '#ff6f8f')}
      <rect x="36" y="58" width="48" height="48" fill="#fff6ea" stroke="#e8c9a8" stroke-width="2"/>${roof(60, 58, 54, 32, '#ff8fa8')}${door(60, 106, 16, 24, '#ffb3c6')}
      ${fl(60, 44, 7, '#ffd84a')}${fl(16, 104, 7, '#ff8fc8')}${fl(104, 104, 7, '#b57cff')}${fl(40, 108, 6, '#ffd84a')}${fl(80, 108, 6, '#ff6f8f')}`,
    gol: () => `<ellipse cx="60" cy="74" rx="54" ry="34" fill="#7fd0ff" stroke="#4fa8e0" stroke-width="3"/><path d="M24 70 q8 -4 16 0 M70 88 q8 -4 16 0 M60 60 q8 -4 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g transform="translate(58 72) scale(.5)"><path d="M-60 0 Q-60 30 0 30 Q60 30 60 0 Q30 -20 0 -10 Q-20 -40 -10 -70 Q0 -90 14 -80 Q4 -60 10 -30 Q40 -30 60 0Z" fill="#fff" stroke="#c9d6e6" stroke-width="4"/><path d="M14 -80 L30 -76 L16 -70Z" fill="#ffa53b"/><circle cx="8" cy="-76" r="3" fill="#2a1830"/></g>
      ${[[12, 60], [108, 64]].map(p => `<path d="M${p[0]} ${p[1] + 20} L${p[0]} ${p[1] - 14}" stroke="#3f9a4f" stroke-width="3"/><ellipse cx="${p[0]}" cy="${p[1] - 16}" rx="3" ry="8" fill="#9a6440"/>`).join('')}`,
    peri: () => `<ellipse cx="60" cy="112" rx="36" ry="6" fill="#5a3557" opacity=".15"/>
      <path d="M44 110 L48 40 L72 40 L76 110Z" fill="#e8dcff" stroke="#a88ad8" stroke-width="2"/>${roof(60, 40, 40, 34, '#9b5cf6')}${flag(60, 6, '#ff8fc8')}
      ${door(60, 110, 14, 22, '#c9a8ff')}<rect x="55" y="54" width="10" height="14" rx="5" fill="#ffe8a8"/>
      ${[[24, 30], [98, 22], [94, 70], [22, 76]].map(p => `<path d="${A.starPath(p[0], p[1], 6, 0.35)}" fill="#ffd84a"/>`).join('')}`,
    lily: () => `<ellipse cx="60" cy="110" rx="50" ry="7" fill="#2f7f3f" opacity=".2"/>
      <rect x="12" y="62" width="96" height="46" rx="20" fill="#4fae69"/><path d="M34 108 L34 50 Q60 20 86 50 L86 108" fill="none" stroke="#fff" stroke-width="5"/>
      ${[[34, 48], [48, 34], [60, 30], [72, 34], [86, 48]].map((p, i) => fl(p[0], p[1], 6, ['#ff8fc8', '#fff', '#ffd84a'][i % 3])).join('')}
      ${fl(20, 100, 6, '#fff')}${fl(100, 100, 6, '#fff')}${fl(60, 104, 6, '#ffd84a')}`,
    deniz: () => `<ellipse cx="60" cy="98" rx="56" ry="18" fill="#7fd0ff" stroke="#4fa8e0" stroke-width="2"/>
      <path d="M30 96 Q28 60 60 30 Q92 60 90 96Z" fill="#ffc4d6" stroke="#e88aa8" stroke-width="2.5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M60 92 L${38 + i * 11} ${54 + Math.abs(2 - i) * 6}" stroke="#e88aa8" stroke-width="2"/>`).join('')}
      <circle cx="60" cy="30" r="6" fill="#fff" stroke="#d6c6d8" stroke-width="1.5"/>${door(60, 96, 12, 16, '#7fd0ff')}<path d="M16 100 q8 -4 16 0 M88 104 q8 -4 16 0" stroke="#fff" stroke-width="3" fill="none"/>`,
    cayir: () => `<ellipse cx="60" cy="110" rx="50" ry="7" fill="#2f7f3f" opacity=".2"/>
      <rect x="24" y="58" width="72" height="50" fill="#fff6e0" stroke="#d8b98a" stroke-width="2"/>${roof(60, 58, 86, 38, '#ff7a6b')}
      <rect x="52" y="78" width="16" height="30" rx="4" fill="#c98a5a"/><rect x="30" y="68" width="16" height="16" fill="#8fd0ff" stroke="#fff" stroke-width="2"/><rect x="74" y="68" width="16" height="16" fill="#8fd0ff" stroke="#fff" stroke-width="2"/>
      <rect x="76" y="24" width="10" height="20" fill="#b06a4a"/>${fl(16, 104, 6, '#ff8fc8')}${fl(104, 104, 6, '#ffd84a')}`,
    agac: () => `<ellipse cx="60" cy="112" rx="40" ry="6" fill="#2f7f3f" opacity=".2"/>
      <rect x="50" y="50" width="20" height="62" rx="5" fill="#9c6a45" stroke="#6e4528" stroke-width="2"/><circle cx="60" cy="38" r="34" fill="#4fbf6b" stroke="#2f8d48" stroke-width="2"/>
      <rect x="34" y="46" width="52" height="30" fill="#e8b27a" stroke="#a8713c" stroke-width="2"/>${roof(60, 46, 60, 20, '#ff8fa8')}<rect x="54" y="56" width="12" height="20" rx="3" fill="#a8713c"/>
      <path d="M86 76 L86 112 M96 76 L96 112 M86 86 L96 86 M86 98 L96 98" stroke="#a8713c" stroke-width="2.5"/>`,
    kutuphane: () => `<ellipse cx="60" cy="110" rx="50" ry="7" fill="#5a3557" opacity=".15"/>
      <rect x="18" y="50" width="84" height="58" fill="#fff0e0" stroke="#d8b98a" stroke-width="2"/>${roof(60, 50, 96, 26, '#7cc4ff')}
      ${[28, 44, 76, 92].map(x => `<rect x="${x - 3}" y="56" width="6" height="52" fill="#fff" stroke="#d8b98a" stroke-width="1.2"/>`).join('')}
      <g transform="translate(60 80)"><path d="M-16 -10 Q-8 -14 0 -10 Q8 -14 16 -10 L16 12 Q8 8 0 12 Q-8 8 -16 12Z" fill="#fff" stroke="#b57cff" stroke-width="2.5"/><path d="M0 -10 L0 12" stroke="#b57cff" stroke-width="2"/></g>`
  };

  // inScene: büyük arka plan içinde (viewBox'sız grup)
  function building(id, scale, inScene) {
    const img = !inScene && AD.assetImg('bld-' + id, 'bld');
    if (img) return img;
    const body = (BUILD[id] || BUILD.saray)();
    if (inScene) return `<g transform="scale(${scale}) translate(-60 -110)">${body}</g>`;
    return `<svg class="bld" viewBox="0 0 120 120">${body}</svg>`;
  }

  return { scene, building, cloud, tree, pine, sparkles };
})();
