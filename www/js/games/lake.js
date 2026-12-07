// Kristal Göl: Balık Tutma (sayma, rakam, toplamaya giriş) ve Nilüfer Atlama (rakam tanıma)
AD.games = AD.games || {};
(function () {
  const U = AD.ui, I = () => AD.items;
  const FISH = ['#ff9a4d', '#ff6fb1', '#ffd23f', '#5aa9ff', '#a06bff', '#4cc38a'];
  const N = n => U.NUM_TR[n];

  function numOpts(ans, lo, hi, k) {
    const s = new Set([ans]);
    while (s.size < (k || 3)) { const v = lo + U.rand(hi - lo + 1); if (Math.abs(v - ans) <= 3) s.add(v); }
    return U.shuffle([...s]);
  }
  const dots = n => `<span class="ndots">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
  const numBtn = (n, withDots) => `<button class="opt num" data-n="${n}"><b>${n}</b>${withDots ? dots(n) : ''}</button>`;

  // ---------- Balık Tutma ----------
  AD.games.balik = () => AD.game.run({
    id: 'balik', place: 'gol', cls: 'fish-game',
    makeQ(L) {
      if (L === 1) return { type: 'catch', start: 0, n: 1 + U.rand(5) };
      if (L === 2) { const k = 1 + U.rand(5); return { type: 'count', k, opts: numOpts(k, 1, 5) }; }
      if (L === 3) { const k = 6 + U.rand(5); return { type: 'count', k, opts: numOpts(k, 5, 10), dots: true }; }
      if (L === 4) return { type: 'add', start: 1 + U.rand(3), n: 1 + U.rand(2) };
      const s = 2 + U.rand(3), n = 1 + U.rand(3);
      return { type: 'add', start: s, n, ask: true, opts: numOpts(s + n, 2, 10) };
    },
    show(q, api) {
      const basketFish = k => Array.from({ length: k }, (_, i) => `<span class="bf">${I().fish(FISH[i % FISH.length])}</span>`).join('');
      if (q.type === 'count') {
        api.body.innerHTML = `<div class="lake-row"><div class="basket big">${basketFish(q.k)}</div>
          <div class="opts col">${q.opts.map(n => numBtn(n, q.dots)).join('')}</div></div>`;
        api.prompt(['Sepette kaç balık var? Birlikte sayalım, sonra rakamı bul!']);
        bindNums(api, q.k, () => [`${U.cap(N(q.k))} balık!`, ...U.en(U.NUM_EN[q.k])], 'rakam');
        return;
      }
      let caught = 0;
      const total = () => q.start + caught;
      api.body.innerHTML = `<div class="lake-row">
        <div class="pond">${Array.from({ length: 6 }, (_, i) => `<button class="swim" style="--t:${7 + (i % 3) * 2}s;--d:-${i * 1.7}s;--top:${8 + i * 14}%">${I().fish(FISH[(i + 2) % FISH.length])}</button>`).join('')}</div>
        <div class="side"><div class="basket">${basketFish(q.start)}</div><div class="opts row hidden">${q.opts ? q.opts.map(n => numBtn(n, true)).join('') : ''}</div></div>
      </div>`;
      const basket = api.body.querySelector('.basket');
      if (q.type === 'catch') api.prompt([`${U.cap(N(q.n))} balık tut!`, 'Yüzen balıklara dokun.']);
      else api.prompt([`Sepette ${N(q.start)} balık var.`, `${U.cap(N(q.n))} tane daha tut!`]);

      api.body.querySelectorAll('.swim').forEach(f => f.onclick = () => {
        if (api.busy || caught >= q.n) return;
        caught++;
        AD.sfx.splash();
        f.classList.add('caught');
        setTimeout(() => f.remove(), 400);
        basket.insertAdjacentHTML('beforeend', `<span class="bf new">${I().fish(FISH[(total() - 1) % FISH.length])}</span>`);
        if (caught < q.n) { AD.speech.say(q.type === 'catch' ? N(caught) : `${N(caught)}`); return; }
        if (q.type === 'catch') return api.ok([`${U.cap(N(q.n))} balık tuttun!`, ...U.en(U.NUM_EN[q.n] + ' fish')]);
        const count = Array.from({ length: total() }, (_, i) => N(i + 1)).join(', ');
        if (!q.ask) return api.ok(['Hadi hepsini sayalım:', count + '!', `${q.start} artı ${q.n}, ${N(total())} eder!`], { delay: 5200 });
        api.body.querySelector('.opts').classList.remove('hidden');
        api.prompt(['Şimdi kaç balık oldu? Rakamı bul!']);
        bindNums(api, total(), () => [`Evet! ${q.start} artı ${q.n}, ${N(total())} eder!`], 'toplama');
      });
    }
  });

  function bindNums(api, ans, good, kind) {
    api.body.querySelectorAll('.num').forEach(b => b.onclick = () => {
      if (api.busy) return;
      const n = +b.dataset.n;
      if (n === ans) { b.classList.add('right'); return api.ok(good()); }
      if (api.wrong(kind, [`Bu ${N(n)}.`, 'Balıkları parmağınla tek tek sayalım.'], b, `${ans} yerine ${n}`) >= 2) api.hint(`.num[data-n="${ans}"]`);
    });
  }

  // ---------- Nilüfer Atlama ----------
  const SPOTS = [[12, 70], [28, 40], [44, 72], [58, 38], [74, 66], [88, 34], [20, 14], [50, 10], [80, 10], [92, 82]];

  AD.games.nilufer = () => AD.game.run({
    id: 'nilufer', place: 'gol', cls: 'pad-game',
    makeQ(L, idx, st) {
      if (L === 1) return { pads: [1, 2, 3, 4, 5], target: idx + 1, from: idx || null, say: idx ? `Şimdi ${N(idx + 1)} numaralı nilüfere atla!` : 'Bir numaralı nilüfere atla!', order: true };
      if (L === 2) return { pads: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target: idx + 6, from: idx + 5, say: `${U.cap(U.abl(N(idx + 5)))} sonra hangisi gelir? ${U.cap(N(idx + 6))} numaralı nilüferi bul!` };
      if (L === 3) { const t = 1 + U.rand(10); return { pads: U.shuffle(numOpts6(t, 1, 10)), target: t, from: null, say: `${U.cap(N(t))} numaralı nilüferi bul!` }; }
      if (L === 4) { const x = 1 + U.rand(9); return { pads: U.shuffle(numOpts6(x + 1, 1, 10, x)), target: x + 1, from: x, say: `${U.cap(U.abl(N(x)))} sonra hangi sayı gelir? O nilüfere atla!` }; }
      const t = 11 + U.rand(10);
      return { pads: U.shuffle(numOpts6(t, 10, 20)), target: t, from: null, say: `${U.cap(N(t))} numaralı nilüferi bul!` };
    },
    show(q, api) {
      const pads = q.pads.slice(0, 10);
      const spots = SPOTS.slice(0, pads.length);
      api.body.innerHTML = `<div class="padpond">
        ${pads.map((n, i) => `<button class="pad" data-n="${n}" style="left:${spots[i][0]}%;top:${spots[i][1]}%">${I().lilypad(n, n === q.from)}</button>`).join('')}
        <div class="frog">${AD.art.me('happy')}</div>
      </div>`;
      const frog = api.body.querySelector('.frog');
      const place = n => {
        const i = pads.indexOf(n);
        if (i < 0) { frog.style.left = '2%'; frog.style.top = '88%'; return; }
        frog.style.left = spots[i][0] + '%'; frog.style.top = spots[i][1] + '%';
      };
      place(q.from);
      api.prompt([q.say]);
      api.body.querySelectorAll('.pad').forEach(b => b.onclick = () => {
        if (api.busy) return;
        const n = +b.dataset.n;
        if (n === q.target) {
          frog.classList.add('jumping');
          place(n);
          AD.sfx.splash();
          setTimeout(() => frog.classList.remove('jumping'), 600);
          return api.ok([`${U.cap(N(n))}!`, ...U.en(U.NUM_EN[n])]);
        }
        if (n === q.from) return AD.speech.say('Şu an bu nilüferin üstündeyiz. Bir sonrakini bulalım.');
        if (api.wrong('rakam', [`Bu ${N(n)}.`, q.say], b, `${q.target} yerine ${n}`) >= 2) api.hint(`.pad[data-n="${q.target}"]`);
      });
    }
  });

  function numOpts6(ans, lo, hi, keep) {
    const s = new Set([ans]);
    if (keep) s.add(keep);
    let guard = 0;
    while (s.size < 6 && guard++ < 200) s.add(lo + U.rand(hi - lo + 1));
    return [...s];
  }
})();
