// Pembe Saray: odalara açılan kapılar.
AD.palace = function () {
  const U = AD.ui, S = AD.store.state;
  const rooms = [
    { id: 'giyinme', name: 'Giyinme Odası', icon: '👗', ready: false },
    { id: 'dans', name: 'Dans Salonu', icon: '💃', ready: false },
    { id: 'salon', name: 'Güzellik ve Saç Salonu', icon: '💅', ready: true }
  ];
  const root = U.render(`<section class="screen palace">
    ${U.topbar({ back: 'map', sound: true })}
    <div class="room">
      <div class="host">${AD.art.character(S.companion, {}, 'happy')}</div>
      <div class="doors">${rooms.map(r => `<button class="door ${r.ready ? 'ready' : 'soon'}" data-id="${r.id}">
        <span class="pic">${r.icon}</span><span class="lbl">${U.esc(r.name)}</span>${r.ready ? '' : '<span class="ribbon">yakında</span>'}
      </button>`).join('')}</div>
    </div>
  </section>`);
  U.bindTop(root, () => AD.app.go(AD.map));

  root.querySelectorAll('.door').forEach(b => b.onclick = () => {
    const r = rooms.find(x => x.id === b.dataset.id);
    AD.sfx.tap();
    U.clearPrompt();
    if (r.ready) AD.app.go(AD.salon.start);
    else { U.shake(b); AD.speech.say(`${r.name} hazırlanıyor. Çok yakında açılacak!`); }
  });

  U.prompt(['Pembe Saray\'a hoş geldin!', 'Güzellik salonuna gidelim mi? Parlayan kapıya dokun!']);
};
