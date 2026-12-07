// Çiçek Sarayı: Pasta Mutfağı (dinleme, sayma, sıralı yönerge)
AD.games = AD.games || {};
(function () {
  const U = AD.ui, A = AD.art, I = () => AD.items;
  const N = n => U.NUM_TR[n];

  function host() { const c = AD.store.state.companion; return c === 'gul' ? 'lily' : 'gul'; }

  function orderSay(o) {
    if (o.seq) {
      const steps = o.seq.map(s => s === 'cream' ? 'kremayı sür' : s === 'berries' ? `${N(o.berries)} çilek koy` : 'tacı yerleştir');
      if (steps.length === 2) return `Önce ${steps[0]}, sonra ${steps[1]}!`;
      return `Önce ${steps[0]}, sonra ${steps[1]}, en son ${steps[2]}!`;
    }
    let t = `Pastaya ${N(o.berries)} çilek`;
    if (o.candles) t += ` ve ${N(o.candles)} mum`;
    return t + ' koy!';
  }

  AD.games.pasta = () => AD.game.run({
    id: 'pasta', place: 'cicek', cls: 'cake-game',
    makeQ(L) {
      if (L === 1) return { berries: 1 + U.rand(3), candles: 0 };
      if (L === 2) return { berries: 2 + U.rand(4), candles: 0, num: true };
      if (L === 3) return { berries: 1 + U.rand(4), candles: 1 + U.rand(3), num: true };
      if (L === 4) return { cream: true, berries: 3 + U.rand(3), candles: 0, seq: ['cream', 'berries'], num: true };
      return { cream: true, berries: 2 + U.rand(3), candles: 0, crown: true, seq: ['cream', 'berries', 'crown'], num: true };
    },
    show(o, api) {
      const B = api.body, h = host();
      const c = { cream: false, berries: 0, candles: 0, crown: false };
      const tools = [['berry', I().strawberry(), 'Çilek']];
      if (o.candles || api.level >= 3) tools.push(['candle', I().candle(), 'Mum']);
      if (api.level >= 4) tools.unshift(['cream', I().cream(), 'Krema']);
      if (api.level >= 4) tools.push(['crown', I().crownIcon(), 'Taç']);
      const orderIcons = [];
      if (o.cream) orderIcons.push(`<span class="oi">${I().cream()}</span>`);
      if (o.berries) orderIcons.push(`<span class="oi">${I().strawberry()}${o.num ? `<b class="num">${o.berries}</b>` : `<span class="xn">${'•'.repeat(o.berries)}</span>`}</span>`);
      if (o.candles) orderIcons.push(`<span class="oi">${I().candle()}<b class="num">${o.candles}</b></span>`);
      if (o.crown) orderIcons.push(`<span class="oi">${I().crownIcon()}</span>`);
      B.innerHTML = `<div class="kitchen">
        <div class="k-left"><div class="bubble2 order">${orderIcons.join(o.seq ? '<span class="arrow">➜</span>' : '')}</div><div class="who small">${A.character(h, {}, 'happy')}</div></div>
        <div class="k-mid"><div class="cake">${I().cake(c)}</div></div>
        <div class="k-right"><div class="tools-col">${tools.map(t => `<button class="tool big" data-t="${t[0]}" aria-label="${t[2]}">${t[1]}</button>`).join('')}</div>
          <div class="actions"><button class="act clean" aria-label="Temizle">🧽</button><button class="act done" aria-label="Hazır">✨</button></div></div>
      </div>`;
      const draw = () => { B.querySelector('.cake').innerHTML = I().cake(c); };
      api.prompt([`Ben ${AD.store.name(h)}.`, orderSay(o)]);

      B.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
        if (api.busy) return;
        const t = b.dataset.t;
        if (o.seq) {
          if (t === 'berry' && !c.cream) { if (api.wrong('sira', ['Önce kremayı sürmeliyiz!'], b) >= 2) api.hint('[data-t="cream"]'); return; }
          if (t === 'crown' && c.berries < o.berries) { if (api.wrong('sira', ['Taç en son! Önce çilekleri koyalım.'], b) >= 2) api.hint('[data-t="berry"]'); return; }
        }
        if (t === 'berry') { if (c.berries >= 8) return; c.berries++; AD.sfx.plop(); AD.speech.say(N(c.berries)); }
        if (t === 'candle') { if (c.candles >= 6) return; c.candles++; AD.sfx.plop(); AD.speech.say(N(c.candles) + ' mum'); }
        if (t === 'cream') { c.cream = true; AD.sfx.sparkle(); AD.speech.say(['Krema!', ...U.en('cream')]); }
        if (t === 'crown') { c.crown = true; AD.sfx.sparkle(); AD.speech.say(['Taç!', ...U.en('crown')]); }
        draw();
      });
      B.querySelector('.clean').onclick = () => { if (api.busy) return; Object.assign(c, { cream: false, berries: 0, candles: 0, crown: false }); AD.sfx.tap(); draw(); };
      B.querySelector('.done').onclick = () => {
        if (api.busy) return;
        let miss = null;
        if (o.cream && !c.cream) miss = 'Kremayı unuttuk!';
        else if (c.berries !== o.berries) miss = `Çilekleri sayalım: ${c.berries ? Array.from({ length: c.berries }, (_, i) => N(i + 1)).join(', ') : 'hiç çilek yok'}. Kaç tane istemişti?`;
        else if ((o.candles || 0) !== c.candles) miss = `Mumları sayalım: ${c.candles ? Array.from({ length: c.candles }, (_, i) => N(i + 1)).join(', ') : 'hiç mum yok'}. Kaç mum istemişti?`;
        else if (o.crown && !c.crown) miss = 'Tacı unuttuk!';
        else if (!o.crown && c.crown) miss = 'Bu sefer taç istemedi. Silip yeniden yapabiliriz.';
        else if (!o.cream && c.cream && api.level < 4) miss = null;
        if (!miss) {
          B.querySelector('.who').innerHTML = A.character(h, {}, 'joy');
          return api.ok(['Ne güzel bir pasta! Teşekkürler!', ...U.en('cake'), U.pick(['Tam istediğim gibi!', 'Çok dikkatli çalıştın!'])], { delay: 3400 });
        }
        if (api.wrong(c.berries !== o.berries ? 'sayi' : 'eksik', [miss], B.querySelector('.cake')) >= 2) {
          AD.speech.say([orderSay(o)], { queue: true });
          if (c.berries !== o.berries) api.hint('[data-t="berry"]');
        }
      };
    }
  });
})();
