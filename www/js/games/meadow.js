// Çayır Evi: Sağlıklı Tabak, Günlük Rutinler, Duygular
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const N = n => U.NUM_TR[n];

  // ---------- Sağlıklı Tabak ----------
  const F = {
    sebze: [['🥕', 'havuç', 'carrot'], ['🥦', 'brokoli', 'broccoli'], ['🥒', 'salatalık', 'cucumber'], ['🍅', 'domates', 'tomato'], ['🌽', 'mısır', 'corn'], ['🥬', 'marul', 'lettuce']],
    meyve: [['🍎', 'elma', 'apple'], ['🍌', 'muz', 'banana'], ['🍓', 'çilek', 'strawberry'], ['🍇', 'üzüm', 'grapes'], ['🍐', 'armut', 'pear'], ['🍊', 'portakal', 'orange']],
    sut: [['🥛', 'süt', 'milk'], ['🧀', 'peynir', 'cheese']],
    tatli: [['🍬', 'şeker', 'candy'], ['🍭', 'lolipop', 'lollipop'], ['🍩', 'donut', 'donut'], ['🧁', 'kek', 'cupcake']]
  };
  const CATN = { sebze: 'sebze', meyve: 'meyve', sut: 'süt ürünü', tatli: 'tatlı' };
  const item = (cat, x) => ({ cat, e: x[0], tr: x[1], en: x[2] });
  const pick = (cat, n) => U.shuffle(F[cat]).slice(0, n).map(x => item(cat, x));

  AD.games.tabak = () => AD.game.run({
    id: 'tabak', place: 'cayir', cls: 'plate-game',
    makeQ(L) {
      if (L === 1) { const o = U.shuffle([...pick('sebze', 1), ...pick('meyve', 1), ...pick(U.pick(['sebze', 'meyve']), 1)]); const t = o[0]; return { type: 'name', list: U.shuffle(dedupe(o)), t }; }
      if (L === 2) { const o = dedupe([...pick('sebze', 2), ...pick('meyve', 2)]); const t = U.pick(o); return { type: 'count', list: U.shuffle(o), t, n: 2 + U.rand(3) }; }
      if (L === 3) { const c = U.pick(['sebze', 'meyve']); return { type: 'cat', cat: c, list: U.shuffle([...pick(c, 3), ...pick(c === 'sebze' ? 'meyve' : 'sebze', 2), ...pick('tatli', 1)]) }; }
      if (L === 4) return { type: 'healthy', list: U.shuffle([...pick('sebze', 2), ...pick('meyve', 2), ...pick('tatli', 2)]), need: 4 };
      return { type: 'meal', list: U.shuffle([...pick('sut', 2), ...pick('meyve', 3), ...pick('sebze', 2), ...pick('tatli', 1)]), need: { sut: 1, meyve: 2, sebze: 1 } };
    },
    show(q, api) {
      const B = api.body;
      const multi = q.type === 'count';
      B.innerHTML = `<div class="plate-wrap"><div class="pantry">${q.list.map((x, i) => `<button class="opt card food" data-i="${i}">${I().emo(x.e)}</button>`).join('')}</div>
        <div class="plate-side">${q.type === 'meal' ? `<div class="need">${Object.entries(q.need).map(([c, n]) => `<span class="nd" data-c="${c}">${F[c][0][0]}<b>${n}</b></span>`).join('')}</div>` : ''}
        <div class="plate"><div class="on-plate"></div></div></div></div>`;
      const plate = B.querySelector('.on-plate');
      const put = x => { plate.insertAdjacentHTML('beforeend', `<span class="pf">${x.e}</span>`); AD.sfx.plop(); };
      const got = { sebze: 0, meyve: 0, sut: 0, tatli: 0 };
      let count = 0;
      const say = {
        name: [`Tabağa ${q.t && q.t.tr} koy!`],
        count: [`Tabağa ${N(q.n || 0)} ${q.t && q.t.tr} koy!`],
        cat: [`Bütün ${q.cat === 'sebze' ? 'sebzeleri' : 'meyveleri'} tabağa koy!`],
        healthy: ['Tabağı sağlıklı yiyeceklerle doldur!', 'Dört tane sağlıklı yiyecek seç.'],
        meal: ['Kahvaltı tabağı hazırlayalım!', 'Bir süt ürünü, iki meyve ve bir sebze koy.']
      }[q.type];
      api.prompt(say);
      B.querySelectorAll('.food').forEach(b => b.onclick = () => {
        if (api.busy) return;
        const x = q.list[+b.dataset.i];
        const used = () => { if (!multi) { b.classList.add('gone'); b.disabled = true; } };
        if (q.type === 'name') {
          if (x.e === q.t.e) { put(x); used(); return api.ok([`${U.cap(x.tr)}!`, ...U.en(x.en), 'Afiyet olsun!']); }
          if (api.wrong('isim', [`Bu ${x.tr}. ${U.cap(q.t.tr)} arıyoruz.`], b) >= 2) api.hint(`.food[data-i="${q.list.indexOf(q.t)}"]`);
          return;
        }
        if (q.type === 'count') {
          if (x.e !== q.t.e) { if (api.wrong('isim', [`Bu ${x.tr}. ${U.cap(q.t.tr)} koyalım.`], b) >= 2) api.hint(`.food[data-i="${q.list.indexOf(q.t)}"]`); return; }
          count++; put(x);
          if (count >= q.n) return api.ok([`${U.cap(N(q.n))} ${x.tr}!`, ...U.en(U.NUM_EN[q.n])]);
          AD.speech.say(N(count));
          return;
        }
        if (x.cat === 'tatli') { if (api.wrong('saglik', [`${U.cap(x.tr)} tatlı bir şey. Onu bazen, az yeriz. Şimdi sağlıklı bir şey seçelim.`], b) >= 2) api.hint('.food:not(.gone)'); return; }
        if (q.type === 'cat') {
          if (x.cat !== q.cat) { api.wrong('grup', [`${U.cap(x.tr)} bir ${CATN[x.cat]}. Biz ${CATN[q.cat]} arıyoruz.`], b); return; }
          put(x); used();
          const left = q.list.filter((y, i) => y.cat === q.cat && !B.querySelector(`.food[data-i="${i}"]`).classList.contains('gone'));
          if (!left.length) return api.ok([`Bütün ${q.cat === 'sebze' ? 'sebzeleri' : 'meyveleri'} buldun!`]);
          AD.speech.say([U.cap(x.tr) + '!', ...U.en(x.en)]);
          return;
        }
        if (q.type === 'healthy') {
          put(x); used(); count++;
          if (count >= q.need) return api.ok(['Ne sağlıklı bir tabak! Afiyet olsun!', ...U.en('healthy')]);
          AD.speech.say([U.cap(x.tr) + '!', ...U.en(x.en)]);
          return;
        }
        // meal
        if (got[x.cat] >= q.need[x.cat]) { api.wrong('grup', [`Yeterince ${CATN[x.cat]} koyduk. Başka ne lazım?`], b); return; }
        got[x.cat]++; put(x); used();
        const nd = B.querySelector(`.nd[data-c="${x.cat}"]`);
        if (got[x.cat] >= q.need[x.cat]) nd.classList.add('ok');
        if (Object.keys(q.need).every(c => got[c] >= q.need[c])) return api.ok(['Harika bir kahvaltı tabağı!', ...U.en('breakfast')]);
        AD.speech.say([U.cap(x.tr) + '!', `Bir ${CATN[x.cat]}.`]);
      });
    }
  });
  function dedupe(a) { const s = new Set(); return a.filter(x => (s.has(x.e) ? false : s.add(x.e))); }

  // ---------- Günlük Rutinler ----------
  const ROUT = [
    { id: 'el', tr: 'Ellerimizi yıkayalım', steps: [['🚰', 'Ellerini ıslat'], ['🧼', 'Sabunla'], ['👐', 'Ovala'], ['💦', 'Durula'], ['🧻', 'Kurula']] },
    { id: 'dis', tr: 'Dişlerimizi fırçalayalım', steps: [['🪥', 'Fırçaya macun sür'], ['😁', 'Dişlerini fırçala'], ['💧', 'Ağzını çalkala']] },
    { id: 'uyku', tr: 'Uyku zamanı', steps: [['🛁', 'Banyo yap'], ['👚', 'Pijamanı giy'], ['🪥', 'Dişlerini fırçala'], ['📖', 'Masal dinle'], ['😴', 'Uyu']] },
    { id: 'sabah', tr: 'Günaydın! Sabah oldu', steps: [['🌞', 'Uyan'], ['🚿', 'Yüzünü yıka'], ['👗', 'Giyin'], ['🥣', 'Kahvaltı yap'], ['🧸', 'Oyna']] }
  ];

  AD.games.rutin = () => AD.game.run({
    id: 'rutin', place: 'cayir', cls: 'routine-game',
    makeQ(L, idx) {
      const n = [0, 2, 3, 3, 4, 5][L];
      const pool = ROUT.filter(r => r.steps.length >= n);
      const r = pool[idx % pool.length];
      const s0 = U.rand(r.steps.length - n + 1);
      const steps = r.steps.slice(s0, s0 + n);
      return { r, steps, cards: U.shuffle(steps.map((s, i) => i)), next: 0 };
    },
    show(q, api) {
      const B = api.body;
      B.innerHTML = `<div class="routine"><div class="rslots">${q.steps.map((_, i) => `<span class="rs" data-i="${i}"><b>${i + 1}</b></span>`).join('<span class="arrow">➜</span>')}</div>
        <div class="opts">${q.cards.map(i => `<button class="opt card step" data-i="${i}">${I().emo(q.steps[i][0])}<span class="lbl">${q.steps[i][1]}</span></button>`).join('')}</div></div>`;
      api.prompt([`${q.r.tr}!`, 'Resimleri sırayla diz. Önce ne yaparız?']);
      B.querySelectorAll('.step').forEach(b => b.onclick = () => {
        if (api.busy || b.classList.contains('gone')) return;
        const i = +b.dataset.i;
        if (i === q.next) {
          const s = B.querySelectorAll('.rs')[i];
          s.innerHTML = I().emo(q.steps[i][0]);
          s.classList.add('done');
          b.classList.add('gone');
          AD.sfx.plop();
          q.next++;
          if (q.next >= q.steps.length) return api.ok(['Sırayı çok güzel dizdin!', 'Hadi şimdi gerçekten de yapalım!'], { delay: 3200 });
          AD.speech.say([q.steps[i][1] + '.', 'Sonra ne yaparız?']);
        } else if (api.wrong('sira', [`${q.steps[i][1]}... Bunu biraz sonra yaparız. Önce ne yapmalıyız?`], b) >= 2) api.hint(`.step[data-i="${q.next}"]`);
      });
    }
  });

  // ---------- Duygular ----------
  const MOODS = [['happy', 'mutlu', 'happy'], ['sad', 'üzgün', 'sad'], ['surprised', 'şaşkın', 'surprised'], ['joy', 'heyecanlı', 'excited']];
  const mood = id => MOODS.find(m => m[0] === id);
  const nm = id => AD.store.name(id);
  const STORIES = [
    { who: 'pamuk', text: () => `${U.gen(nm('pamuk'))} havucu yere düştü ve kayboldu.`, mood: 'sad', help: [['🥕', 'Havucu birlikte bulalım', 1], ['😴', 'Uyuyalım', 0]], end: () => `${nm('pamuk')} havucunu buldu, çok sevindi!` },
    { who: 'bal', text: () => `${U.gen(nm('bal'))} balonu uçup gitti.`, mood: 'sad', help: [['🎈', 'Ona yeni bir balon verelim', 1], ['🏃', 'Koşup gidelim', 0]], end: () => `${nm('bal')} yeni balonuna bayıldı!` },
    { who: 'buzi', text: () => `${U.gen(nm('buzi'))} dondurması yere düştü.`, mood: 'sad', help: [['🍦', 'Dondurmamızı paylaşalım', 1], ['🙈', 'Gözümüzü kapatalım', 0]], end: () => `Paylaştığın için ${nm('buzi')} çok mutlu oldu!` },
    { who: 'pofuduk', text: () => `${nm('pofuduk')} tek başına oturuyor, oynayacak arkadaşı yok.`, mood: 'sad', help: [['🤝', 'Onunla birlikte oynayalım', 1], ['🚪', 'Odadan çıkalım', 0]], end: () => `${nm('pofuduk')} yeni arkadaşıyla çok eğleniyor!` },
    { who: 'minnos', text: () => `${nm('minnos')} kapıyı açtı ve herkes "Sürpriz!" diye bağırdı. Doğum günü partisi varmış!`, mood: 'surprised' },
    { who: 'isilti', text: () => `${nm('isilti')} gökyüzünde kocaman bir gökkuşağı gördü. Hiç bu kadar büyüğünü görmemişti!`, mood: 'surprised' },
    { who: 'bambu', text: () => `${nm('bambu')} kaybettiği oyuncağını buldu!`, mood: 'happy' },
    { who: 'findik', text: () => `${nm('findik')} yaptığı resmi annesine gösterdi, annesi çok beğendi.`, mood: 'happy' },
    { who: 'pamuk', text: () => `${nm('pamuk')} yarın lunaparka gidecek. Sabırsızlanıyor, yerinde duramıyor!`, mood: 'joy' },
    { who: 'bal', text: () => `${nm('bal')} birazdan en sevdiği arkadaşıyla buluşacak. Zıp zıp zıplıyor!`, mood: 'joy' }
  ];

  AD.games.duygu = () => AD.game.run({
    id: 'duygu', place: 'cayir', cls: 'feel-game',
    makeQ(L, idx, st) {
      const comp = AD.store.state.companion;
      if (L <= 2) {
        const who = U.pick(A.ANIMALS.filter(a => a !== comp));
        const ms = U.shuffle(L === 1 ? MOODS.slice(0, 3) : MOODS).slice(0, L === 1 ? 3 : 4);
        return { type: 'face', who, opts: ms.map(m => m[0]), ans: ms[0][0] };
      }
      const used = st.prev.map(p => p.s);
      let pool = STORIES.filter(s => !used.includes(s) && s.who !== comp);
      if (L === 3) pool = pool.filter(s => s.mood !== 'joy');
      const s = U.pick(pool.length ? pool : STORIES);
      const k = L === 3 ? 3 : 4;
      const others = U.shuffle(MOODS.filter(m => m[0] !== s.mood)).slice(0, k - 1).map(m => m[0]);
      return { type: 'story', s, who: s.who, opts: U.shuffle([s.mood, ...others]), ans: s.mood, step: 0 };
    },
    show(q, api) {
      const B = api.body;
      const faces = () => `<div class="opts faces ${q.opts.length === 4 ? 'four' : 'three'}">${q.opts.map(m => `<button class="opt card face" data-m="${m}">${A.character(q.who, {}, m)}<span class="lbl">${U.cap(mood(m)[1])}</span></button>`).join('')}</div>`;
      if (q.type === 'face') {
        B.innerHTML = faces();
        const m = mood(q.ans);
        api.prompt([`${U.cap(m[1])} yüzü bul!`]);
        bindFaces(api, q, () => api.ok([`Evet! ${U.cap(m[1])}!`, ...U.en(m[2])]));
        return;
      }
      B.innerHTML = `<div class="story"><div class="st-who">${A.character(q.who, {}, 'happy')}</div><div class="st-right">${faces()}</div></div>`;
      api.prompt([q.s.text(), `${nm(q.who)} nasıl hissediyor?`]);
      bindFaces(api, q, () => {
        const m = mood(q.ans);
        B.querySelector('.st-who').innerHTML = A.character(q.who, {}, q.ans);
        AD.sfx.good();
        if (!q.s.help) return api.ok([`Evet, ${m[1]}!`, ...U.en(m[2])]);
        B.querySelector('.st-right').innerHTML = `<div class="opts two">${U.shuffle(q.s.help).map((h, i) => `<button class="opt card help" data-ok="${h[2]}">${I().emo(h[0])}<span class="lbl">${h[1]}</span></button>`).join('')}</div>`;
        api.prompt([`Evet, ${nm(q.who)} ${m[1]}.`, 'Ona nasıl yardım edelim?']);
        B.querySelectorAll('.help').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (b.dataset.ok === '1') {
            B.querySelector('.st-who').innerHTML = A.character(q.who, {}, 'joy');
            return api.ok([q.s.end(), 'Yardım etmek ne güzel!'], { delay: 3800 });
          }
          if (api.wrong('yardim', ['Hımm, bu onu sevindirir mi? Başka ne yapabiliriz?'], b) >= 2) api.hint('.help[data-ok="1"]');
        });
      });
    }
  });

  function bindFaces(api, q, good) {
    api.body.querySelectorAll('.face').forEach(b => b.onclick = () => {
      if (api.busy) return;
      if (b.dataset.m === q.ans) { b.classList.add('right'); return good(); }
      if (api.wrong('duygu', [`Bu yüz ${mood(b.dataset.m)[1]}. Yüzlerine dikkatli bakalım.`], b) >= 2) api.hint(`.face[data-m="${q.ans}"]`);
    });
  }
})();
