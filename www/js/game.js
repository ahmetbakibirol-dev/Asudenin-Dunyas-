// Ortak oyun motoru: 5 soruluk tur, uyarlanabilir zorluk, ipucu, yıldız ödülü ve Günün Macerası.
AD.game = (function () {
  const U = AD.ui;
  let st = null;

  // def = { id, place, name, round, makeQ(level, idx, st), show(q, api), cls }
  function run(def) {
    const S = AD.store.state;
    clearTimers();
    const level = def.fixedLevel || S.levels[def.id] || 1;
    st = {
      def, level, idx: 0, mistakes: 0, qWrong: 0,
      busy: false, q: null, prev: [], timers: [], round: typeof def.round === 'function' ? def.round(level) : (def.round || 5)
    };
    AD.app.inGame = true;
    next();
  }

  function clearTimers() { if (st) { st.timers.forEach(clearTimeout); st.timers = []; } }
  function later(fn, ms) { const my = st; const t = setTimeout(() => { if (st === my) fn(); }, ms); st.timers.push(t); return t; }

  function frame() {
    const def = st.def;
    const dots = Array.from({ length: st.round }, (_, i) => `<i class="${i < st.idx ? 'on' : ''}"></i>`).join('');
    const place = AD.placeById(def.place);
    const root = U.render(`<section class="screen game g-${def.id} ${def.cls || ''}">
      <div class="bg">${AD.scenes.scene(def.scene || def.place)}</div>
      ${U.topbar({ back: 'place', backIcon: place ? `<span class="bk-bld">${AD.scenes.building(place.id)}</span>` : '', sound: true, mid: `<div class="dots">${dots}</div>` })}
      <div class="gbody"></div>
    </section>`);
    U.bindTop(root, exit);
    return root;
  }

  function exit() {
    clearTimers();
    AD.app.inGame = false;
    const def = st && st.def;
    st = null;
    AD.app.go(() => AD.place(def ? def.place : 'saray'));
  }

  function next() {
    clearTimers();
    if (st.idx >= st.round) return finish();
    st.qWrong = 0;
    st.busy = false;
    const q = st.def.makeQ(st.level, st.idx, st);
    st.q = q;
    st.prev.push(q);
    const root = frame();
    st.def.show(q, api(root));
  }

  function api(root) {
    const body = root.querySelector('.gbody');
    const a = {
      root, body,
      get level() { return st.level; },
      get idx() { return st.idx; },
      get qWrong() { return st.qWrong; },
      get busy() { return !st || st.busy; },
      set busy(v) { if (st) st.busy = v; },
      say: (p, o) => AD.speech.say(p, o),
      prompt: p => U.prompt(p),
      later,
      ok, wrong, hint, mark,
      en: U.en
    };
    return a;
  }

  function hint(sel) {
    const els = typeof sel === 'string' ? document.querySelectorAll(sel) : [sel];
    els.forEach(el => el && el.classList.add('hint'));
  }

  // Doğru cevaptan sonra ara adım (tur ilerlemez)
  function mark() { AD.sfx.good(); }

  // Soru tamamlandı
  function ok(parts, opts) {
    if (!st || st.busy) return;
    opts = opts || {};
    st.busy = true;
    U.clearPrompt();
    AD.sfx.good();
    U.confetti(14);
    st.idx++;
    const dot = document.querySelectorAll('.dots i')[st.idx - 1];
    if (dot) dot.classList.add('on');
    const gs = AD.store.state.stats.games[st.def.id];
    if (gs) gs.correct++;
    AD.store.save();
    const p = [].concat(parts || [U.pick(U.GOOD)]);
    AD.speech.say(p);
    later(next, opts.delay || 2600);
  }

  // Yanlış cevap: nazik uyarı. Aynı soruda kaçıncı yanlış olduğunu döndürür.
  // detail: karıştırılan şey, ör. "7 yerine 9" (ebeveyn raporu için)
  function wrong(kind, parts, el, detail) {
    if (!st) return 0;
    st.mistakes++;
    st.qWrong++;
    const gs = AD.store.state.stats.games[st.def.id];
    if (gs) {
      gs.wrong++;
      if (kind) gs.mistakes[kind] = (gs.mistakes[kind] || 0) + 1;
      if (detail) gs.mistakes['~' + detail] = (gs.mistakes['~' + detail] || 0) + 1;
    }
    AD.store.save();
    AD.sfx.soft();
    if (el) U.shake(el);
    if (parts) AD.speech.say(parts);
    return st.qWrong;
  }

  function finish() {
    const def = st.def;
    const m = st.mistakes;
    const again = () => run(def);
    st = null;
    reward(def.id, m, again, () => AD.place(def.place), def.fixedLevel);
  }

  // Tur sonu ödülü (Güzellik Salonu da kullanır)
  function reward(id, mistakes, again, home, noLevel) {
    const S = AD.store.state;
    let earned = 1, up = false;
    S.starsTotal++;
    if (S.stats.games[id]) S.stats.games[id].rounds++;
    if (S.levels[id] !== undefined && !noLevel) {
      if (mistakes === 0) {
        S.streaks[id] = (S.streaks[id] || 0) + 1;
        if (S.streaks[id] >= 2 && S.levels[id] < 5) {
          S.levels[id]++;
          S.streaks[id] = 0;
          S.starsTotal++;
          earned = 2;
          up = true;
        }
      } else {
        S.streaks[id] = 0;
        if (mistakes >= 3 && S.levels[id] > 1) S.levels[id]--;
      }
    }
    const adv = adventure.onRound(id);
    if (adv) { S.starsTotal++; earned++; }
    AD.store.save();
    AD.app.inGame = false;
    AD.sfx.win();
    U.confetti(40);

    const ov = document.createElement('div');
    ov.className = 'reward';
    ov.innerHTML = `<div class="r-card">
      <div class="r-who">${AD.art.me('joy')}</div>
      <div class="r-right">
        <div class="r-stars">${Array.from({ length: earned }, () => '<span class="r-star">⭐</span>').join('')}</div>
        <div class="r-plus">+${earned}</div>
        ${up ? '<div class="r-up">🎀 Yeni seviye!</div>' : ''}
        ${adv ? '<div class="r-up">🗺️ Günün Macerası tamam!</div>' : ''}
        <div class="r-btns"><button class="act again" aria-label="Tekrar oyna">🔁</button><button class="act home" aria-label="Geri dön">🏠</button></div>
      </div>
    </div>`;
    (document.querySelector('.screen') || document.body).appendChild(ov);
    document.querySelectorAll('.stars b').forEach(b => { b.textContent = AD.store.stars(); });

    const parts = [earned === 1 ? 'Yaşasın! Bir yıldız kazandın!' : `Yaşasın! ${U.NUM_TR[earned]} yıldız kazandın!`];
    if (up) parts.push('Çok iyi çalıştın, yeni seviyeye geçtin!');
    if (adv) parts.push('Günün Macerası\'nı da tamamladın! Bir yıldız daha!');
    if (AD.en()) parts.push({ t: 'Great job!', lang: 'en-US' });
    parts.push('Tekrar oynamak için dönen oka, geri dönmek için eve dokun.');
    U.prompt(parts);
    ov.querySelector('.again').onclick = () => { AD.sfx.tap(); AD.app.go(again); };
    ov.querySelector('.home').onclick = () => { AD.sfx.tap(); AD.app.go(home); };
  }

  // ---------- Günün Macerası ----------
  const ADVENTURES = [
    { id: 'dogum', title: () => `${AD.ui.gen(AD.store.name('gul'))} doğum günü`, steps: [['pasta', 'cicek', 'Çiçek Sarayı\'nda pasta yap'], ['balon', 'saray', 'Pembe Saray\'da balonları hazırla'], ['dans', 'saray', 'Partide dans et']] },
    { id: 'gol', title: 'Göl şenliği', steps: [['balik', 'gol', 'Kristal Göl\'de balık tut'], ['mantar', 'orman', 'Ormanda mantar topla'], ['salon', 'saray', 'Arkadaşını şenliğe hazırla']] },
    { id: 'bulut', title: () => `${AD.ui.gen(AD.store.name('isilti'))} sürprizi`, steps: [['sekil', 'bulut', 'Bulut Sarayı\'nda şekilleri bul'], ['saklambac', 'orman', 'Ormanda saklanan hayvanları bul'], ['pasta', 'cicek', 'Çiçek Sarayı\'nda sürpriz pasta yap']] },
    { id: 'konser', title: 'Orman konseri', steps: [['saklambac', 'orman', 'Ormanda hayvanları bul'], ['muzik', 'peri', 'Peri Kulesi\'nde melodi çal'], ['nokta', 'bulut', 'Bulut Sarayı\'nda resim yap']] },
    { id: 'piknik', title: () => `${AD.store.name('lily')} ile piknik`, steps: [['tabak', 'cayir', 'Çayır Evi\'nde sağlıklı tabak hazırla'], ['balik', 'gol', 'Kristal Göl\'de balık say'], ['lily', 'lily', 'İngiliz Bahçesi\'nde İngilizce oyna']] },
    { id: 'deniz', title: 'Deniz Prensesi\'nin daveti', steps: [['hafiza', 'deniz', 'Deniz kabuklarını eşleştir'], ['nilufer', 'gol', 'Nilüferlerin üstünden atla'], ['balon', 'saray', 'Balo balonlarını hazırla']] },
    { id: 'yardim', title: 'Arkadaşlara yardım günü', steps: [['duygu', 'cayir', 'Üzgün arkadaşına yardım et'], ['yapboz', 'agac', 'Ağaç Ev\'de yapboz tamamla'], ['harf', 'kutuphane', 'Kütüphanede harfleri bul']] }
  ];

  const adventure = {
    LIST: ADVENTURES,
    today() {
      const S = AD.store.state, d = AD.store.today();
      if (S.adventure.day !== d || !ADVENTURES.find(a => a.id === S.adventure.id)) {
        const ok = ADVENTURES.filter(a => a.steps.every(s => AD.placeOpen(s[1])));
        let h = 0;
        for (const ch of d) h = (h * 31 + ch.charCodeAt(0)) % 9973;
        const a = ok.length ? ok[h % ok.length] : ADVENTURES[0];
        S.adventure = { day: d, id: a.id, done: [], rewarded: false };
        AD.store.save();
      }
      return ADVENTURES.find(a => a.id === S.adventure.id);
    },
    // Bir tur bitince çağrılır; macera bu turla tamamlandıysa true döner.
    onRound(gameId) {
      const S = AD.store.state, a = adventure.today();
      if (!a || S.adventure.rewarded) return false;
      const i = a.steps.findIndex((s, k) => s[0] === gameId && !S.adventure.done.includes(k));
      if (i < 0) return false;
      S.adventure.done.push(i);
      if (S.adventure.done.length >= a.steps.length) { S.adventure.rewarded = true; return true; }
      return false;
    },
    speak() {
      const S = AD.store.state, a = adventure.today();
      if (S.adventure.rewarded) return ['Günün Macerası\'nı tamamladın! Yarın yeni bir macera var.'];
      const left = a.steps.filter((s, k) => !S.adventure.done.includes(k));
      return [`Günün Macerası: ${typeof a.title === 'function' ? a.title() : a.title}!`, ...left.map(s => s[2] + '.')];
    }
  };

  return { run, reward, adventure, exit, get state() { return st; } };
})();
