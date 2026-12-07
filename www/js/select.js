// İlk açılış: Asude yol arkadaşını tek başına seçer.
AD.select = function () {
  const U = AD.ui, S = AD.store.state;
  const ids = ['pamuk', 'isilti', 'gul'];
  const root = U.render(`<section class="screen select">
    <div class="sel-cards">${ids.map(id => `<button class="sel-card" data-id="${id}">${AD.art.character(id, {}, 'happy')}<span>${U.esc(AD.store.name(id))}</span></button>`).join('')}</div>
    <button class="ok-btn hidden" aria-label="Seç">✔</button>
  </section>`);

  let chosen = null;
  U.prompt([`Merhaba ${AD.store.name('child')}! Kendine bir arkadaş seç!`]);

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
    setTimeout(() => AD.app.go(AD.map, { keepSpeech: true }), 2200);
  };
};
