// Peri Kulesi: Müzik Kulesi (melodi tekrarı, ince-kalın ses, enstrüman tanıma)
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const BELLS = ['#ff7eb6', '#ffa040', '#ffd84a', '#5ccc77', '#4fa8ff', '#a678ff'];
  const BN = ['pembe', 'turuncu', 'sarı', 'yeşil', 'mavi', 'mor'];
  const INS = [['piyano', 'piyano', 'piano', '🎹'], ['davul', 'davul', 'drum', '🥁'], ['keman', 'keman', 'violin', '🎻'], ['trompet', 'trompet', 'trumpet', '🎺']];
  function teacher() { const c = AD.store.state.companion; return c === 'lale' ? 'isilti' : 'lale'; }

  AD.games.muzik = () => AD.game.run({
    id: 'muzik', place: 'peri', cls: 'music-game',
    makeQ(L) {
      if (L === 3) return { type: 'pitch', high: Math.random() < 0.5 };
      if (L === 4) { const opts = U.shuffle(INS).slice(0, 3); return { type: 'instr', ans: U.pick(opts), opts }; }
      const n = { 1: 2, 2: 3, 5: 4 + U.rand(2) }[L];
      const bells = L === 5 ? 6 : 4;
      const mel = [];
      while (mel.length < n) { const b = U.rand(bells); if (b !== mel[mel.length - 1]) mel.push(b); }
      return { type: 'melody', mel, bells, step: 0 };
    },
    show(q, api) {
      const B = api.body, t = teacher();
      if (q.type === 'melody') {
        B.innerHTML = `<div class="music"><div class="who small">${A.character(t, {}, 'happy')}</div>
          <div class="bells">${Array.from({ length: q.bells }, (_, i) => `<button class="bellb" data-b="${i}">${I().bell(BELLS[i])}</button>`).join('')}</div></div>`;
        const bells = B.querySelectorAll('.bellb');
        let demo = true;
        const ring = i => { const b = bells[i]; b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); AD.sfx.bell(i); };
        const play = () => {
          demo = true;
          q.mel.forEach((b, k) => api.later(() => ring(b), 1700 + k * 750));
          api.later(() => { demo = false; q.step = 0; api.prompt(['Şimdi sen çal! Aynı sırayla çanlara dokun.']); }, 1700 + q.mel.length * 750 + 300);
        };
        api.prompt([api.idx === 0 ? `${AD.store.name(t)} bir melodi çalacak. İyi dinle ve izle!` : 'Dinle!']);
        play();
        bells.forEach(b => b.onclick = () => {
          const i = +b.dataset.b;
          ring(i);
          if (api.busy || demo) return;
          if (i === q.mel[q.step]) {
            q.step++;
            if (q.step >= q.mel.length) return api.ok(['Ne güzel bir melodi!', ...U.en('music')], { delay: 2800 });
          } else {
            q.step = 0;
            const n = api.wrong('melodi', [`Bu ${BN[i]} çan. Melodiyi bir daha dinleyelim.`], b);
            AD.speech.say([], { queue: true });
            api.later(play, 1200);
            if (n >= 2) api.later(() => api.hint(`.bellb[data-b="${q.mel[0]}"]`), 1300);
          }
        });
        return;
      }
      if (q.type === 'pitch') {
        B.innerHTML = `<div class="music"><button class="playbtn" aria-label="Dinle">🔔</button>
          <div class="opts two"><button class="opt card" data-h="1"><span class="big-emo">🐦</span><span class="lbl">İnce ses</span></button><button class="opt card" data-h="0"><span class="big-emo">🐻</span><span class="lbl">Kalın ses</span></button></div></div>`;
        const play = () => AD.sfx.pitch(q.high);
        B.querySelector('.playbtn').onclick = play;
        api.prompt(['Dinle! Bu ses ince mi, kalın mı?', 'Kuş gibi ince mi, ayı gibi kalın mı?']);
        api.later(play, 3800);
        B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (api.busy) return;
          if (+b.dataset.h === (q.high ? 1 : 0)) return api.ok([q.high ? 'Evet, ince bir ses! Kuş gibi.' : 'Evet, kalın bir ses! Ayı gibi.']);
          if (api.wrong('ses', ['Bir daha dinleyelim.'], b) >= 2) api.hint(`[data-h="${q.high ? 1 : 0}"]`);
          api.later(play, 1200);
        });
        return;
      }
      B.innerHTML = `<div class="music"><button class="playbtn" aria-label="Dinle">▶</button>
        <div class="opts three">${q.opts.map(o => `<button class="opt card" data-i="${o[0]}"><span class="big-emo">${o[3]}</span><span class="lbl">${U.cap(o[1])}</span></button>`).join('')}</div></div>`;
      const play = () => AD.sfx.instr(q.ans[0]);
      B.querySelector('.playbtn').onclick = play;
      api.prompt(['Dinle! Hangi enstrüman çalıyor?']);
      api.later(play, 2400);
      B.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (api.busy) return;
        if (b.dataset.i === q.ans[0]) return api.ok([`${U.cap(q.ans[1])}!`, ...U.en(q.ans[2])]);
        const o = INS.find(x => x[0] === b.dataset.i);
        AD.sfx.instr(o[0]);
        if (api.wrong('enstruman', [`Bu ${o[1]} sesi.`], b) >= 2) api.hint(`[data-i="${q.ans[0]}"]`);
      });
    }
  });
})();
