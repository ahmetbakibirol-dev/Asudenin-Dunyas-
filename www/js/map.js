// Dünya haritası: Pembe Saray merkezde; mekânlar yıldızlarla açılır.
AD.PLACES = [
  { id: 'saray',     name: 'Pembe Saray',     icon: '🏰', x: 50, y: 50, need: 0, ready: true },
  { id: 'bulut',     name: 'Bulut Sarayı',    icon: '☁️', x: 50, y: 20, need: 0 },
  { id: 'orman',     name: 'Fısıltı Ormanı',  icon: '🌳', x: 19, y: 30, need: 0 },
  { id: 'cicek',     name: 'Çiçek Sarayı',    icon: '🌷', x: 81, y: 30, need: 0 },
  { id: 'gol',       name: 'Kristal Göl',     icon: '🦢', x: 24, y: 76, need: 0 },
  { id: 'peri',      name: 'Peri Kulesi',     icon: '🧚', x: 87, y: 62, need: 5 },
  { id: 'lily',      name: 'İngiliz Bahçesi', icon: '🌼', x: 70, y: 82, need: 10 },
  { id: 'deniz',     name: 'Deniz Sarayı',    icon: '🐚', x: 47, y: 84, need: 15 },
  { id: 'cayir',     name: 'Çayır Evi',       icon: '🏡', x: 8,  y: 55, need: 20 },
  { id: 'agac',      name: 'Ağaç Ev',         icon: '🍄', x: 32, y: 52, need: 25 },
  { id: 'kutuphane', name: 'Kütüphane',       icon: '📚', x: 68, y: 56, need: 30 }
];

AD.map = function () {
  const U = AD.ui, S = AD.store.state;
  const isOpen = p => S.settings.unlockAll || S.starsTotal >= p.need;
  const center = AD.PLACES[0];
  const roads = AD.PLACES.slice(1).map(p => `<line x1="${center.x}" y1="${center.y}" x2="${p.x}" y2="${p.y}"/>`).join('');
  const walkerPos = p => `left:${Math.min(p.x + (p.id === 'saray' ? 11 : 6), 94)}%;top:${Math.min(p.y + (p.id === 'saray' ? 8 : 4), 90)}%`;
  const here = AD.PLACES.find(p => p.id === S.mapPos) || center;

  const root = U.render(`<section class="screen map">
    ${U.topbar({ sound: true })}
    <div class="world">
      <svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none">${roads}</svg>
      ${AD.PLACES.map(p => `<button class="place ${isOpen(p) ? '' : 'locked'} ${p.ready ? 'ready' : ''} ${p.id === 'saray' ? 'big' : ''}" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%">
        <span class="pic">${p.icon}</span><span class="lbl">${U.esc(p.name)}</span>
        ${isOpen(p) ? '' : `<span class="lock">🔒 ⭐${p.need}</span>`}
      </button>`).join('')}
      <div class="walker" style="${walkerPos(here)}">${AD.art.character(S.companion, {}, 'happy')}</div>
    </div>
  </section>`);
  U.bindTop(root);

  const walker = root.querySelector('.walker');
  let walking = false;
  function walkTo(p, done) {
    walking = true;
    walker.classList.add('walking');
    walker.setAttribute('style', walkerPos(p));
    S.mapPos = p.id;
    AD.store.save();
    setTimeout(() => { walker.classList.remove('walking'); walking = false; done(); }, 1200);
  }

  root.querySelectorAll('.place').forEach(b => b.onclick = () => {
    if (walking) return;
    const p = AD.PLACES.find(q => q.id === b.dataset.id);
    AD.sfx.tap();
    U.clearPrompt();
    if (!isOpen(p)) {
      U.shake(b);
      AD.speech.say([`${p.name} kilitli. Açmak için ${p.need} yıldız gerekiyor.`, `Şu an ${S.starsTotal} yıldızın var. Oyun oynadıkça yıldız toplarsın!`]);
      return;
    }
    walkTo(p, () => {
      if (p.id === 'saray') AD.app.go(AD.palace);
      else AD.speech.say(`${p.name}! Burası çok yakında hazır olacak. Şimdilik Pembe Saray'da oynayalım!`);
    });
  });

  // Yeni açılan mekânlar için kutlama
  const fresh = AD.PLACES.filter(p => p.need > 0 && isOpen(p) && !S.seenUnlocks.includes(p.id));
  fresh.forEach(p => S.seenUnlocks.push(p.id));
  if (fresh.length) AD.store.save();

  const parts = [];
  if (!AD.app.greeted) {
    AD.app.greeted = true;
    parts.push(`Merhaba ${AD.store.name('child')}!`);
    if (AD.en()) parts.push({ t: `Hello, ${AD.store.name('child')}!`, lang: 'en-US' });
  }
  if (fresh.length && !S.settings.unlockAll) {
    fresh.forEach(p => root.querySelector(`.place[data-id="${p.id}"]`).classList.add('fresh'));
    AD.sfx.win();
    U.confetti(36);
    parts.push(`Yaşasın! ${fresh.map(p => p.name).join(' ve ')} açıldı!`);
  }
  parts.push('Nereye gidelim? Pembe Saray\'a dokun!');
  U.prompt(parts);
};
