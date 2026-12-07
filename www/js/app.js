// Uygulama akışı: açılış, ekranlar arası geçiş, günlük süre, göz molası ve dinlenme ekranı.
AD.app = (function () {
  const S = () => AD.store.state;
  const BREAK_AFTER = 15 * 60;   // saniye
  const TICK = 5;                // saniye

  let cur = null, inRest = false, warned = false, session = 0, breakDue = false, onBreak = false;

  const app = { inGame: false, greeted: false };

  function remaining() {
    const s = S();
    if (!s.settings.limit) return Infinity;
    return s.settings.limit * 60 - s.usage.sec;
  }
  const limitReached = () => remaining() <= 0;

  app.go = function (fn, opts) {
    opts = opts || {};
    if (!opts.keepSpeech) AD.speech.stop();
    AD.ui.clearPrompt();
    app.inGame = false;
    if (!S().companion && fn !== AD.select) fn = AD.select;
    if (limitReached()) { cur = fn; return showRest(); }
    if (breakDue) { breakDue = false; session = 0; return showBreak(() => app.go(fn)); }
    inRest = false;
    cur = fn;
    fn();
    const r = remaining();
    if (!warned && r <= 120 && r > 0) {
      warned = true;
      AD.speech.say('İki dakika sonra dinlenme zamanı geliyor.', { queue: true });
    }
  };

  // Ebeveyn bölümü kapanınca: oyun sürüyorsa dokunma, değilse ekranı yenile.
  app.afterParent = function () {
    if (!S().companion) return app.go(AD.select);
    if (app.inGame || document.querySelector('.reward')) return;
    if (inRest && !limitReached()) return app.go(AD.map);
    if (inRest) return;
    app.go(cur || AD.map);
  };

  const HOME_TASKS = [
    'Evde üç tane pembe eşya bul!',
    'Evde beş tane yuvarlak şey bul!',
    'Annene ya da babana bugün en sevdiğin rengi söyle!',
    'Oyuncaklarını büyükten küçüğe diz!',
    'Bir resim çiz ve ailene göster!'
  ];

  function showRest() {
    inRest = true;
    const task = AD.ui.pick(HOME_TASKS);
    const root = AD.ui.render(`<section class="screen rest">
      <header class="topbar"><div class="tb-side"></div><div class="tb-mid"></div><div class="tb-side right"><button class="rbtn gear" data-act="parent" aria-label="Ebeveyn">⚙️</button></div></header>
      <div class="rest-body"><div class="moon">🌙</div><div class="zz">✨ ⭐ ✨</div><div class="sleeper">${AD.art.me('joy')}</div></div>
    </section>`);
    AD.ui.bindTop(root);
    const parts = ['Bugün çok güzel oynadık! Şimdi dinlenme zamanı.', 'Sana evde küçük bir görev: ' + task];
    if (AD.en()) parts.push({ t: 'Bye bye, see you tomorrow!', lang: 'en-US' });
    AD.speech.say(parts);
  }

  function showBreak(done) {
    onBreak = true;
    AD.ui.render(`<section class="screen pause">
      <div class="pause-body"><div class="eyes">👀</div><div class="count">20</div><div class="mover">${AD.art.me('happy')}</div></div>
    </section>`);
    AD.speech.say(['Göz molası zamanı!', 'Gözlerini kapat ve beşe kadar say.']);
    let n = 20;
    const el = document.querySelector('.pause .count');
    const iv = setInterval(() => {
      n--;
      if (el) el.textContent = n;
      if (n === 12) AD.speech.say('Şimdi kollarını yukarı kaldır ve kocaman esne!');
      if (n === 5) AD.speech.say('Harika! Oyuna dönüyoruz.');
      if (n <= 0) { clearInterval(iv); onBreak = false; done(); }
    }, 1000);
  }

  setInterval(() => {
    if (document.hidden || AD.parent.isOpen() || !cur) return;
    const s = S(), d = AD.store.today();
    if (s.usage.day !== d) { s.usage.day = d; s.usage.sec = 0; warned = false; }
    if (inRest) return;
    s.usage.sec += TICK;
    s.history[d] = (s.history[d] || 0) + TICK;
    const keys = Object.keys(s.history).sort();
    while (keys.length > 60) delete s.history[keys.shift()];
    if (!onBreak) session += TICK;
    AD.store.save();
    if (session >= BREAK_AFTER) breakDue = true;
    if (limitReached() && !app.inGame && !onBreak) showRest();
  }, TICK * 1000);

  app.start = function () {
    const c = S().companion;
    AD.ui.render(`<section class="screen splash">
      <div class="bg">${AD.scenes.scene('map')}</div>
      <div class="splash-in">
        <div class="logo">${AD.scenes.building('saray')}</div>
        <h1>${AD.ui.esc(AD.ui.gen(AD.store.name('child')))} Dünyası</h1>
        <div class="splash-friends">${(c ? [c] : ['pamuk', 'gul', 'isilti']).map(id => AD.art.character(id, S().worn[id] || {}, 'joy')).join('')}</div>
        <button class="play" aria-label="Başla">▶</button>
      </div>
    </section>`);
    document.querySelector('.play').onclick = () => {
      AD.sfx.unlock();
      AD.sfx.good();
      AD.sfx.music(S().settings.music);
      app.go(S().companion ? AD.map : AD.select);
    };
  };

  // Android: geri tuşu bir önceki ekrana döner, ekran açık kalır, uygulama tam ekran çalışır.
  function nativeSetup() {
    const P = window.Capacitor && window.Capacitor.Plugins;
    if (!P) return;
    if (P.App) P.App.addListener('backButton', () => {
      if (AD.parent.isOpen()) { const c = document.querySelector('#overlay .pp-close, #overlay .g-close'); if (c) c.click(); return; }
      const al = document.querySelector('.album .close'); if (al) { al.click(); return; }
      const b = document.querySelector('.topbar [data-act="back"]'); if (b) b.click();
    });
    if (P.KeepAwake) P.KeepAwake.keepAwake().catch(() => {});
    if (P.StatusBar) P.StatusBar.hide().catch(() => {});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) AD.sfx.musicStop(); else AD.sfx.music(S().settings.music);
  });

  app.nativeSetup = nativeSetup;
  return app;
})();

AD.app.nativeSetup();

document.addEventListener('contextmenu', e => e.preventDefault());
AD.app.start();
