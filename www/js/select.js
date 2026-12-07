// Yol arkadaşı seçimi: Asude 11 karakterden birini tek başına seçer (Giyinme Odası'ndan değiştirebilir).
AD.select = function (fromWardrobe) {
  const U = AD.ui, S = AD.store.state;
  const ids = AD.art.ALL.filter(id => id !== 'lily');
  const root = U.render(`<section class="screen select">
    <div class="bg">${AD.scenes.scene('saray')}</div>
    ${fromWardrobe ? U.topbar({ back: 'place', backIcon: '👗' }) : ''}
    <div class="sel-cards">${ids.map(id => `<button class="sel-card ${S.companion === id ? 'chosen' : ''}" data-id="${id}">${AD.art.character(id, S.worn[id] || {}, 'happy')}<span>${U.esc(AD.store.name(id))}</span></button>`).join('')}</div>
    <button class="ok-btn hidden" aria-label="Seç">✔</button>
  </section>`);
  if (fromWardrobe) U.bindTop(root, () => AD.app.go(AD.wardrobe));

  let chosen = null;
  U.prompt([`Merhaba ${AD.store.name('child')}! Kendine bir arkadaş seç!`, 'Hayvan dostlar ve prensesler seni bekliyor.']);

  root.querySelectorAll('.sel-card').forEach(b => b.onclick = () => {
    AD.sfx.tap();
    chosen = b.dataset.id;
    root.querySelectorAll('.sel-card').forEach(x => x.classList.toggle('chosen', x === b));
    root.querySelector('.ok-btn').classList.remove('hidden');
    U.clearPrompt();
    AD.speech.say([`Ben ${AD.store.name(chosen)}! Seninle oynamak isterim!`, 'Beni seçmek için yeşil düğmeye dokun.']);
  });
  root.querySelector('.ok-btn').onclick = () => {
    if (!chosen) return;
    S.companion = chosen;
    AD.store.save();
    AD.sfx.win();
    U.confetti(30);
    AD.speech.say('Yaşasın! Hadi dünyamızı gezelim!');
    root.querySelector('.ok-btn').disabled = true;
    setTimeout(() => AD.app.go(fromWardrobe ? AD.wardrobe : AD.map, { keepSpeech: true }), 2200);
  };
};
