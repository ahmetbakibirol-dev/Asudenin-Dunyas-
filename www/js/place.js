// Mekânlar: dünya haritasındaki yerler, ev sahipleri ve içlerindeki oyunlar.
(function () {
  const I = () => AD.items;
  const G = id => () => AD.games[id]();

  AD.PLACES = [
    { id: 'saray',     name: 'Pembe Saray',     x: 50, y: 47, need: 0,  hosts: [],                 critter: ['🕊️', 'Gugu!'] },
    { id: 'bulut',     name: 'Bulut Sarayı',    x: 50, y: 14, need: 0,  hosts: ['isilti', 'minnos'], critter: ['🌈', 'Gökkuşağı! Rainbow!'] },
    { id: 'orman',     name: 'Fısıltı Ormanı',  x: 17, y: 28, need: 0,  hosts: ['bambu', 'bal'],    critter: ['🐿️', 'Merhaba! Fındık topluyorum.'] },
    { id: 'cicek',     name: 'Çiçek Sarayı',    x: 83, y: 28, need: 0,  hosts: ['gul'],             critter: ['🐝', 'Vızzz! Çiçeklerden bal yapıyorum.'] },
    { id: 'gol',       name: 'Kristal Göl',     x: 22, y: 76, need: 0,  hosts: ['buzi', 'pofuduk'], critter: ['🦆', 'Vak vak!'] },
    { id: 'peri',      name: 'Peri Kulesi',     x: 88, y: 62, need: 5,  hosts: ['lale'],            critter: ['✨', 'Sihirli bir parıltı!'] },
    { id: 'lily',      name: 'İngiliz Bahçesi', x: 71, y: 82, need: 10, hosts: ['lily'],            critter: ['🦋', 'Butterfly! Kelebek!'] },
    { id: 'deniz',     name: 'Deniz Sarayı',    x: 47, y: 84, need: 15, hosts: ['inci'],            critter: ['🐠', 'Blup blup!'] },
    { id: 'cayir',     name: 'Çayır Evi',       x: 8,  y: 53, need: 20, hosts: ['pamuk'],           critter: ['🐞', 'Ben uğur böceği!'] },
    { id: 'agac',      name: 'Ağaç Ev',         x: 31, y: 50, need: 25, hosts: ['findik'],          critter: ['🦉', 'Hu hu!'] },
    { id: 'kutuphane', name: 'Kütüphane',       x: 69, y: 52, need: 30, hosts: [],                  critter: ['📖', 'Bir varmış, bir yokmuş...'] }
  ];

  // Mekândaki oyunlar
  AD.ACTIVITIES = {
    saray: [
      { id: 'giyinme', name: 'Giyinme Odası', icon: () => AD.art.itemIcon('balo'), start: () => AD.wardrobe() },
      { id: 'balon', name: 'Balo Balonları', icon: () => I().balloon('#ff6fb1'), start: G('balon') },
      { id: 'simon', name: 'Prenses Diyor Ki', icon: () => AD.art.itemIcon('tac'), start: G('simon') },
      { id: 'dans', name: 'Dans Sırası', icon: () => I().emo('💃'), start: G('dans') },
      { id: 'salon', name: 'Güzellik Salonu', icon: () => AD.art.bottle('#ff6fb1'), start: () => AD.salon.start() }
    ],
    gol: [
      { id: 'balik', name: 'Balık Tutma', icon: () => I().fish('#ff9a4d'), start: G('balik') },
      { id: 'nilufer', name: 'Nilüfer Atlama', icon: () => I().lilypad(3), start: G('nilufer') }
    ],
    orman: [
      { id: 'mantar', name: 'Mantar Toplama', icon: () => I().mushroom('#ef3b4b'), start: G('mantar') },
      { id: 'saklambac', name: 'Saklambaç', icon: () => I().bush(), start: G('saklambac') }
    ],
    cicek: [
      { id: 'pasta', name: 'Pasta Mutfağı', icon: () => I().cake({ cream: true, berries: 3, candles: 2 }), start: G('pasta') }
    ],
    bulut: [
      { id: 'nokta', name: 'Nokta Birleştirme', icon: () => I().emo('✏️'), start: G('nokta') },
      { id: 'boyama', name: 'Boyama', icon: () => I().emo('🎨'), start: () => AD.games.boyama() },
      { id: 'cizgi', name: 'Çizgi Takibi', icon: () => I().emo('〰️'), start: () => AD.games.cizgi() },
      { id: 'sekil', name: 'Şekiller', icon: () => I().shape('yildiz', '#ffc83d'), start: G('sekil') }
    ],
    peri: [
      { id: 'muzik', name: 'Müzik Kulesi', icon: () => I().bell('#b57cff'), start: G('muzik') }
    ],
    lily: [
      { id: 'lily', name: 'Lily ile İngilizce', icon: () => I().emo('🌼'), start: G('lily') }
    ],
    deniz: [
      { id: 'hafiza', name: 'Deniz Kabukları', icon: () => I().shell('#ffc4d6'), start: G('hafiza') }
    ],
    cayir: [
      { id: 'tabak', name: 'Sağlıklı Tabak', icon: () => I().emo('🥕'), start: G('tabak') },
      { id: 'rutin', name: 'Günlük Rutinler', icon: () => I().emo('🪥'), start: G('rutin') },
      { id: 'duygu', name: 'Duygular', icon: () => I().emo('😊'), start: G('duygu') }
    ],
    agac: [
      { id: 'yapboz', name: 'Yapboz', icon: () => I().emo('🧩'), start: G('yapboz') },
      { id: 'golge', name: 'Gölge Bulma', icon: () => I().shape('kalp', '#ff6fb1', true), start: G('golge') }
    ],
    kutuphane: [
      { id: 'harf', name: 'Harfler', icon: () => `<span class="emo letter">A</span>`, start: G('harf') }
    ]
  };

  AD.placeById = id => AD.PLACES.find(p => p.id === id);
  AD.placeOpen = id => {
    const p = AD.placeById(id), S = AD.store.state;
    return !!p && (S.settings.unlockAll || S.starsTotal >= p.need || (id === 'lily' && S.settings.english === 'lily'));
  };

  const GREET = {
    saray: 'Pembe Saray\'a hoş geldin! Ne oynamak istersin?',
    bulut: 'Bulut Sarayı\'na hoş geldin! Burada resim yapar, şekiller buluruz.',
    orman: 'Fısıltı Ormanı\'na hoş geldin! Şşş, hayvanlar saklanıyor olabilir.',
    cicek: 'Çiçek Sarayı\'na hoş geldin! Hadi birlikte pasta yapalım.',
    gol: 'Kristal Göl\'e hoş geldin! Balıklar seni bekliyor.',
    peri: 'Peri Kulesi\'ne hoş geldin! Sihirli çanlarla müzik yapalım.',
    lily: 'Welcome! Ben Prenses Lily. İngilizce konuşurum!',
    deniz: 'Deniz Sarayı\'na hoş geldin! Deniz kabuklarının altında sürprizler var.',
    cayir: 'Çayır Evi\'ne hoş geldin! Burada sağlıklı yemekler ve güzel alışkanlıklar var.',
    agac: 'Ağaç Ev\'e hoş geldin! Yapboz ve gölge oyunları burada.',
    kutuphane: 'Kütüphaneye hoş geldin! Harflerle tanışalım.'
  };

  AD.place = function (id) {
    const U = AD.ui, S = AD.store.state;
    const p = AD.placeById(id) || AD.PLACES[0];
    const acts = AD.ACTIVITIES[p.id] || [];
    const who = [S.companion].concat(p.hosts.filter(h => h !== S.companion));
    const root = U.render(`<section class="screen place-scr p-${p.id}">
      <div class="bg">${AD.scenes.scene(p.id)}</div>
      ${U.topbar({ back: 'map', sound: true, mid: `<div class="title">${U.esc(p.name)}</div>` })}
      <div class="place-body">
        <div class="friends">${who.map((h, i) => `<button class="friend f${i}" data-id="${h}">${i === 0 ? AD.art.me('happy') : AD.art.character(h, {}, 'happy')}</button>`).join('')}</div>
        <div class="acts n${acts.length}">${acts.map(a => `<button class="actcard" data-id="${a.id}"><span class="pic">${a.icon()}</span><span class="lbl">${U.esc(a.name)}</span></button>`).join('')}</div>
      </div>
      <button class="critter" aria-label="Sürpriz">${p.critter[0]}</button>
    </section>`);
    U.bindTop(root, () => AD.app.go(AD.map));

    root.querySelectorAll('.actcard').forEach(b => b.onclick = () => {
      AD.sfx.tap();
      U.clearPrompt();
      const a = acts.find(x => x.id === b.dataset.id);
      AD.app.go(a.start);
    });
    root.querySelectorAll('.friend').forEach(b => b.onclick = () => {
      const h = b.dataset.id;
      AD.sfx.sparkle();
      b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump');
      const lines = h === S.companion
        ? ['Seninle oynamak çok güzel!', 'Bugün neler yapalım?', 'Sen benim en iyi arkadaşımsın!']
        : [`Merhaba ${AD.store.name('child')}! Ben ${AD.store.name(h)}.`, `Ben ${AD.store.name(h)}. Hoş geldin!`];
      const parts = [U.pick(lines)];
      if (h === 'lily') parts.splice(0, 1, { t: `Hello ${AD.store.name('child')}! I am ${AD.store.name('lily')}.`, lang: 'en-US' });
      AD.speech.say(parts);
    });
    const cr = root.querySelector('.critter');
    cr.onclick = () => {
      AD.sfx.plop();
      cr.classList.remove('pop'); void cr.offsetWidth; cr.classList.add('pop');
      AD.speech.say(p.critter[1]);
    };

    const parts = [GREET[p.id]];
    if (acts.length > 1) parts.push('Bir oyuna dokun!');
    U.prompt(parts);
  };

  // ---------- Dünya haritası ----------
  AD.map = function () {
    const U = AD.ui, S = AD.store.state;
    const isOpen = p => AD.placeOpen(p.id);
    const center = AD.PLACES[0];
    const roads = AD.PLACES.slice(1).map(p => {
      const mx = (center.x + p.x) / 2 + (p.y - center.y) * 0.15, my = (center.y + p.y) / 2 - (p.x - center.x) * 0.1;
      return `<path d="M${center.x} ${center.y} Q${mx} ${my} ${p.x} ${p.y}"/>`;
    }).join('');
    const walkerPos = p => `left:${Math.min(p.x + (p.id === 'saray' ? 10 : 6), 95)}%;top:${Math.min(p.y + 3, 90)}%`;
    const here = AD.placeById(S.mapPos) || center;
    const adv = AD.game.adventure.today();

    const root = U.render(`<section class="screen map">
      <div class="bg">${AD.scenes.scene('map')}</div>
      ${U.topbar({ sound: true })}
      <div class="world">
        ${AD.asset('bg-map') ? '' : `<svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none">${roads}</svg>`}
        ${AD.PLACES.map(p => `<button class="place ${isOpen(p) ? '' : 'locked'} ${p.id === 'saray' ? 'big' : ''}" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%">
          <span class="pic">${AD.scenes.building(p.id)}</span><span class="lbl">${U.esc(p.name)}</span>
          ${isOpen(p) ? '' : `<span class="lock">🔒 ⭐${p.need}</span>`}
        </button>`).join('')}
        <div class="walker" style="${walkerPos(here)}">${AD.art.me('happy')}</div>
      </div>
      <button class="advbtn ${S.adventure.rewarded ? 'done' : ''}" aria-label="Günün Macerası">
        <span class="scroll">📜</span>
        ${adv.steps.map((s, k) => `<span class="st ${S.adventure.done.includes(k) ? 'ok' : ''}">${AD.scenes.building(s[1])}</span>`).join('')}
      </button>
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
      const p = AD.placeById(b.dataset.id);
      AD.sfx.tap();
      U.clearPrompt();
      if (!isOpen(p)) {
        U.shake(b);
        AD.speech.say([`${p.name} kilitli. Açmak için ${p.need} yıldız gerekiyor.`, `Şu an ${S.starsTotal} yıldızın var. Oyun oynadıkça yıldız toplarsın!`]);
        return;
      }
      walkTo(p, () => AD.app.go(() => AD.place(p.id)));
    });
    root.querySelector('.advbtn').onclick = () => { AD.sfx.tap(); U.prompt(AD.game.adventure.speak()); };

    // Yeni açılan mekânlar için kutlama
    const fresh = AD.PLACES.filter(p => p.need > 0 && isOpen(p) && !S.seenUnlocks.includes(p.id));
    fresh.forEach(p => S.seenUnlocks.push(p.id));
    if (fresh.length) AD.store.save();

    const parts = [];
    if (!AD.app.greeted) {
      AD.app.greeted = true;
      const h = new Date().getHours();
      parts.push(`${h < 12 ? 'Günaydın' : h < 18 ? 'Merhaba' : 'İyi akşamlar'} ${AD.store.name('child')}!`);
      if (AD.en()) parts.push({ t: `${h < 12 ? 'Good morning' : h < 18 ? 'Hello' : 'Good evening'}, ${AD.store.name('child')}!`, lang: 'en-US' });
      if (!S.adventure.rewarded) parts.push(...AD.game.adventure.speak());
    }
    if (fresh.length && !S.settings.unlockAll) {
      fresh.forEach(p => root.querySelector(`.place[data-id="${p.id}"]`).classList.add('fresh'));
      AD.sfx.win();
      U.confetti(36);
      parts.push(`Yaşasın! ${fresh.map(p => p.name).join(' ve ')} açıldı!`);
      const host = fresh[0].hosts[0];
      if (host) parts.push(`${AD.store.name(host)} seni evine davet ediyor!`);
    }
    parts.push('Nereye gidelim? Bir yere dokun!');
    U.prompt(parts);
  };
})();
