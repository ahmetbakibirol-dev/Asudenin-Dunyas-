// Giyinme Odası: yıldızlarla kıyafet ve aksesuar alma, giydirme ve albüm.
AD.wardrobe = function () {
  const U = AD.ui, A = AD.art, S = AD.store.state;
  const me = () => S.companion || 'pamuk';
  let slot = 'head', pending = null;
  const worn = () => (S.worn[me()] = S.worn[me()] || {});

  const root = U.render(`<section class="screen wardrobe">
    <div class="bg">${AD.scenes.scene('saray')}</div>
    ${U.topbar({ back: 'place', backIcon: `<span class="bk-bld">${AD.scenes.building('saray')}</span>`, sound: true, mid: '<div class="title">Giyinme Odası</div>' })}
    <div class="wr-body">
      <div class="wr-left">
        <div class="mirror"><div class="model">${A.me('happy', null, true)}</div></div>
        <div class="wr-tools"><button class="rbtn" data-w="photo" aria-label="Albüme kaydet">📷</button><button class="rbtn" data-w="album" aria-label="Albüm">🖼️</button><button class="rbtn" data-w="friend" aria-label="Arkadaş değiştir">👫</button></div>
      </div>
      <div class="wr-right">
        <div class="tabs">${A.SLOTS.map(s => `<button class="tab" data-s="${s.id}">${A.itemIcon(A.ITEMS.find(i => i.slot === s.id).id)}</button>`).join('')}</div>
        <div class="shelf-grid"></div>
      </div>
    </div>
  </section>`);
  U.bindTop(root, () => AD.app.go(() => AD.place('saray')));

  const model = root.querySelector('.model');
  const redraw = mood => { model.innerHTML = A.me(mood || 'happy', null, true); };

  function grid() {
    root.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.s === slot));
    const items = A.ITEMS.filter(i => i.slot === slot);
    root.querySelector('.shelf-grid').innerHTML = items.map(it => {
      const own = S.owned.includes(it.id), on = worn()[it.slot] === it.id;
      return `<button class="wcard ${own ? 'own' : ''} ${on ? 'on' : ''} ${pending === it.id ? 'pending' : ''}" data-id="${it.id}">
        <span class="pic">${A.itemIcon(it.id)}</span>
        ${own ? '<span class="badge ok">✔</span>' : `<span class="badge">⭐${it.price}</span>`}
        ${pending === it.id ? '<span class="buy">✔</span>' : ''}
      </button>`;
    }).join('');
    root.querySelectorAll('.wcard').forEach(b => b.onclick = e => tapItem(b.dataset.id, !!e.target.closest('.buy')));
  }

  function tapItem(id, buy) {
    const it = A.item(id);
    const name = [U.cap(it.tr) + '!', ...U.en(it.en)];
    if (S.owned.includes(id)) {
      pending = null;
      const w = worn();
      if (w[it.slot] === id) { delete w[it.slot]; AD.sfx.tap(); AD.speech.say(`${U.cap(it.tr)} çıkarıldı.`); }
      else { w[it.slot] = id; AD.sfx.sparkle(); AD.speech.say(name); }
      AD.store.save(); redraw(w[it.slot] === id ? 'joy' : 'happy'); grid();
      return;
    }
    if (buy && pending === id) {
      S.starsSpent += it.price;
      S.owned.push(id);
      worn()[it.slot] = id;
      pending = null;
      AD.store.save();
      AD.sfx.win(); U.confetti(24);
      document.querySelectorAll('.stars b').forEach(b => { b.textContent = AD.store.stars(); });
      redraw('joy'); grid();
      AD.speech.say(['Yaşasın! ' + U.cap(it.tr) + ' artık senin!', 'Çok yakıştı!']);
      return;
    }
    AD.sfx.tap();
    if (AD.store.stars() >= it.price) {
      pending = id; grid();
      AD.speech.say([...name, `${U.cap(U.NUM_TR[it.price])} yıldız.`, 'Almak için yeşil işarete dokun.']);
    } else {
      pending = null; grid();
      const need = it.price - AD.store.stars();
      AD.speech.say([...name, `Bunun için ${U.NUM_TR[it.price]} yıldız gerekiyor.`, `${U.cap(U.NUM_TR[need] || String(need))} yıldız daha toplayınca alabilirsin. Oyun oynayarak yıldız kazanırsın!`]);
      U.shake(root.querySelector(`.wcard[data-id="${id}"]`));
    }
  }

  root.querySelectorAll('.tab').forEach(t => t.onclick = () => {
    slot = t.dataset.s; pending = null; AD.sfx.tap(); grid();
    AD.speech.say(A.SLOTS.find(s => s.id === slot).tr);
  });

  root.querySelector('[data-w="photo"]').onclick = () => {
    S.album.unshift({ id: me(), look: Object.assign({}, worn()), day: AD.store.today() });
    S.album = S.album.slice(0, 30);
    AD.store.save();
    AD.sfx.sparkle();
    const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 500);
    AD.speech.say(['Çıt! Resim albüme kaydedildi.']);
  };
  root.querySelector('[data-w="album"]').onclick = () => {
    AD.sfx.tap();
    const ov = document.createElement('div');
    ov.className = 'album';
    ov.innerHTML = `<div class="album-card"><button class="rbtn close" aria-label="Kapat">✕</button>
      <div class="album-grid">${S.album.length ? S.album.map(p => `<div class="photo">${A.character(p.id, p.look, 'joy', true)}</div>`).join('') : '<div class="empty">📷</div>'}</div></div>`;
    root.appendChild(ov);
    AD.speech.say(S.album.length ? 'İşte albümün!' : 'Albüm boş. Fotoğraf makinesine dokunarak resim çekebilirsin.');
    ov.querySelector('.close').onclick = () => { AD.sfx.tap(); ov.remove(); };
  };
  root.querySelector('[data-w="friend"]').onclick = () => { AD.sfx.tap(); AD.app.go(() => AD.select(true)); };
  model.onclick = () => { AD.sfx.sparkle(); redraw('joy'); AD.speech.say(U.pick(['Nasıl olmuşum?', 'Çok güzel oldum, teşekkürler!', 'Hadi dans edelim!'])); setTimeout(() => redraw(), 1500); };

  grid();
  U.prompt(['Giyinme Odası\'na hoş geldin!', 'Yukarıdaki düğmelerden bir raf seç. Eşyaya dokununca adını söylerim.']);
};
