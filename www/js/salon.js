// Güzellik ve Saç Salonu: arkadaşlar müşteri olarak gelir ve sipariş verir.
// Seviye 1: oje rengi · 2: oje + tokalar · 3: sipariş akılda tutulur
// Seviye 4: saç örgüsü örüntüsü · 5: oje + tokalar + yüz boyası, akılda tutulur
AD.salon = (function () {
  const U = AD.ui, A = AD.art;
  const ROUND = 5;
  let st = null;

  function start() {
    const S = AD.store.state;
    st = { level: S.levels.salon || 1, idx: 0, mistakes: 0, custWrong: 0, order: null, look: null, customer: null, busy: false, last: null, hideTimer: null };
    AD.app.inGame = true;
    next();
  }

  function customers() {
    const all = ['pamuk', 'isilti', 'gul'];
    const others = all.filter(x => x !== AD.store.state.companion);
    return others.length ? others : all;
  }

  function makeOrder(L) {
    if (L === 4) return makeBraid();
    const o = { type: 'style', nails: U.pick(A.COLORS).id, hidden: L === 3 || L === 5 };
    if (L >= 2) {
      o.clip = U.pick(Object.keys(A.CLIP));
      o.n = 1 + U.rand(L === 2 ? 3 : L === 3 ? 4 : 5);
    }
    if (L >= 5) o.paint = U.pick(Object.keys(A.PAINT));
    return o;
  }

  function makeBraid() {
    const easy = [['A', 'B'], ['A', 'B', 'B'], ['A', 'A', 'B']];
    const hard = [['A', 'B', 'C'], ['A', 'A', 'B'], ['A', 'B', 'B']];
    const pat = U.pick(st.idx < 2 ? easy : hard);
    const cols = U.shuffle(A.BEADS).slice(0, 3);
    const map = { A: cols[0].id, B: cols[1].id, C: cols[2].id };
    const len = st.idx < 2 ? 5 : 6;
    const seq = [];
    for (let i = 0; i < len; i++) seq.push(map[pat[i % pat.length]]);
    const missing = st.idx < 3 ? 1 : 2;
    return { type: 'braid', seq, filled: len - missing, opts: U.shuffle(cols.map(c => c.id)) };
  }

  // Müşterinin kendi ağzından sipariş
  function orderText(o) {
    const c = A.color(o.nails);
    let t = `${cap(c.tr)} oje`;
    if (o.clip) t += (o.paint ? ', ' : ' ve ') + `${U.NUM_TR[o.n]} tane ${A.CLIP[o.clip].tr} toka`;
    if (o.paint) t += ` ve ${A.PAINT[o.paint].tr} yüz boyası`;
    return t + ' istiyorum!';
  }
  const cap = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  const beadNames = ids => ids.map(id => A.bead(id).tr).join(', ');

  function next() {
    clearTimeout(st.hideTimer);
    if (st.idx >= ROUND) return finish();
    st.custWrong = 0;
    st.busy = false;
    const cs = customers();
    let c = U.pick(cs);
    if (cs.length > 1) while (c === st.last) c = U.pick(cs);
    st.last = st.customer = c;
    st.order = makeOrder(st.level);
    st.look = { nails: null, clips: [], paint: null };
    draw();

    const nm = AD.store.name(c);
    const o = st.order;
    if (o.type === 'braid') {
      U.prompt([`Merhaba! Ben ${nm}. Saçıma boncuklu örgü yapar mısın?`, `Örüntüye bak: ${beadNames(o.seq.slice(0, o.filled))}. Sırada hangi renk var?`]);
      return;
    }
    const parts = [`Merhaba! Ben ${nm}.`];
    if (o.hidden) parts.push('İyi dinle!');
    parts.push(orderText(o));
    U.prompt(parts);
    if (o.hidden) {
      const ms = 2400 + parts.join(' ').length * 80;
      st.hideTimer = setTimeout(() => {
        const b = document.querySelector('.bubble');
        if (b && st.custWrong < 2) b.classList.add('hid');
      }, ms);
    }
  }

  function bubbleHTML(o) {
    if (o.type === 'braid') return '<span class="b-ico">🎀</span>';
    let h = `<span class="b-item">${A.bottle(A.color(o.nails).hex)}</span>`;
    if (o.clip) {
      h += `<span class="b-item clips">${Array.from({ length: o.n }, () => A.clipIcon(o.clip)).join('')}<b class="num">${o.n}</b></span>`;
    }
    if (o.paint) h += `<span class="b-item">${A.paintIcon(o.paint)}</span>`;
    return h;
  }

  function toolsHTML(o, L) {
    const nCol = L === 1 ? 3 : L < 5 ? 5 : 7;
    const cols = U.shuffle(U.shuffle(A.COLORS.filter(c => c.id !== o.nails)).slice(0, nCol - 1).concat(A.color(o.nails)));
    let h = `<div class="shelf"><div class="shelf-row">${cols.map(c => `<button class="tool" data-nail="${c.id}" aria-label="${c.tr} oje">${A.bottle(c.hex)}</button>`).join('')}</div>`;
    if (L >= 2) h += `<div class="shelf-row">${Object.keys(A.CLIP).map(k => `<button class="tool" data-clip="${k}" aria-label="${A.CLIP[k].tr} toka">${A.clipIcon(k)}</button>`).join('')}</div>`;
    if (L >= 5) h += `<div class="shelf-row">${Object.keys(A.PAINT).map(k => `<button class="tool" data-paint="${k}" aria-label="${A.PAINT[k].tr}">${A.paintIcon(k)}</button>`).join('')}</div>`;
    h += `</div><div class="actions"><button class="act clean" aria-label="Temizle">🧽</button><button class="act done" aria-label="Hazır">✨</button></div>`;
    return h;
  }

  function braidHTML(o) {
    return `<div class="braid">${braidBeads(o)}</div>
      <div class="bead-opts">${o.opts.map(id => `<button class="tool bead" data-bead="${id}" aria-label="${A.bead(id).tr}">${A.beadIcon(id)}</button>`).join('')}</div>`;
  }
  function braidBeads(o) {
    return o.seq.map((id, i) => `<span class="bd ${i < o.filled ? '' : 'empty'} ${i === o.filled ? 'next' : ''}">${A.beadIcon(i < o.filled ? id : null)}</span>`).join('<i class="link"></i>');
  }

  function draw() {
    const o = st.order;
    const dots = Array.from({ length: ROUND }, (_, i) => `<i class="${i < st.idx ? 'on' : ''}"></i>`).join('');
    const root = U.render(`<section class="screen salon">
      ${U.topbar({ back: 'palace', sound: true, mid: `<div class="dots">${dots}</div>` })}
      <div class="salon-body">
        <div class="stage">
          <div class="bubble ${o.type === 'braid' ? 'small' : ''}">${bubbleHTML(o)}</div>
          <div class="cust enter">${A.character(st.customer, st.look, 'wait')}</div>
        </div>
        <div class="tools ${o.type === 'braid' ? 'braid-mode' : ''}">${o.type === 'braid' ? braidHTML(o) : toolsHTML(o, st.level)}</div>
      </div>
    </section>`);
    U.bindTop(root, () => { clearTimeout(st.hideTimer); AD.app.go(AD.palace); });
    bind(root);
  }

  function updateCust(mood) {
    const el = document.querySelector('.cust');
    if (el) el.innerHTML = A.character(st.customer, st.look, mood || 'wait');
  }

  function bind(root) {
    root.querySelectorAll('[data-nail]').forEach(b => b.onclick = () => {
      if (st.busy) return;
      const c = A.color(b.dataset.nail);
      st.look.nails = c.id;
      AD.sfx.sparkle();
      updateCust();
      const p = [`${cap(c.tr)} oje!`];
      if (AD.en()) p.push({ t: c.en + '!', lang: 'en-US' });
      AD.speech.say(p);
    });
    root.querySelectorAll('[data-clip]').forEach(b => b.onclick = () => {
      if (st.busy) return;
      if (st.look.clips.length >= 5) { U.shake(b); AD.sfx.soft(); AD.speech.say('Başka toka sığmıyor!'); return; }
      st.look.clips.push(b.dataset.clip);
      AD.sfx.plop();
      updateCust();
      AD.speech.say(U.NUM_TR[st.look.clips.length]);
    });
    root.querySelectorAll('[data-paint]').forEach(b => b.onclick = () => {
      if (st.busy) return;
      const k = b.dataset.paint;
      st.look.paint = k;
      AD.sfx.sparkle();
      updateCust();
      const p = [cap(A.PAINT[k].tr) + '!'];
      if (AD.en()) p.push({ t: A.PAINT[k].en + '!', lang: 'en-US' });
      AD.speech.say(p);
    });
    const clean = root.querySelector('.clean');
    if (clean) clean.onclick = () => {
      if (st.busy) return;
      st.look = { nails: null, clips: [], paint: null };
      AD.sfx.tap();
      updateCust();
    };
    const done = root.querySelector('.done');
    if (done) done.onclick = check;

    // Başa takılan tokaya dokununca çıkar
    root.querySelector('.cust').addEventListener('click', e => {
      const g = e.target.closest('.clip');
      if (!g || st.busy) return;
      st.look.clips.splice(+g.dataset.i, 1);
      AD.sfx.tap();
      updateCust();
      AD.speech.say(st.look.clips.length ? U.NUM_TR[st.look.clips.length] : 'Hiç toka kalmadı.');
    });

    root.querySelectorAll('[data-bead]').forEach(b => b.onclick = () => pickBead(b));
  }

  function countWords(n) { return n ? U.NUM_TR.slice(1, n + 1).join(', ') : 'hiç toka yok'; }

  function mistake(kind) {
    st.mistakes++;
    st.custWrong++;
    const m = AD.store.state.stats.salon.mistakes;
    m[kind] = (m[kind] || 0) + 1;
    AD.store.save();
    AD.sfx.soft();
    U.shake(document.querySelector('.cust'));
  }

  function check() {
    if (st.busy) return;
    const o = st.order, l = st.look;
    let miss = null;
    if (l.nails !== o.nails) miss = l.nails ? 'oje' : 'oje0';
    else if (o.clip && l.clips.some(k => k !== o.clip)) miss = 'tokaTur';
    else if (o.clip && l.clips.length !== o.n) miss = 'sayi';
    else if (!o.clip && l.clips.length) miss = 'fazla';
    else if (o.paint && l.paint !== o.paint) miss = 'boya';
    if (!miss) return success();

    mistake({ oje: 'oje', oje0: 'oje', tokaTur: 'toka', sayi: 'sayi', fazla: 'toka', boya: 'boya' }[miss]);
    const msg = {
      oje0: 'Ojeyi unuttuk! Hangi renk istemişti?',
      oje: 'Hımm, oje rengine bir daha bakalım.',
      tokaTur: 'Tokalara bir daha bakalım. Hangi tokayı istemişti?',
      sayi: `Tokaları birlikte sayalım: ${countWords(l.clips.length)}. Kaç tane istemişti?`,
      fazla: 'Bu sefer toka istemedi. Tokalara dokunup çıkarabilirsin.',
      boya: 'Yüz boyasına bir daha bakalım.'
    }[miss];
    const parts = [msg];
    if (st.custWrong >= 2) {
      // İkinci yanlışta ipucu: sipariş tekrar görünür ve doğru araçlar parlar
      const b = document.querySelector('.bubble');
      if (b) b.classList.remove('hid');
      parts.push(orderText(o));
      hint(`[data-nail="${o.nails}"]`);
      if (o.clip) hint(`[data-clip="${o.clip}"]`);
      if (o.paint) hint(`[data-paint="${o.paint}"]`);
    }
    AD.speech.say(parts);
  }

  function hint(sel) { const el = document.querySelector(sel); if (el) el.classList.add('hint'); }

  function pickBead(b) {
    if (st.busy) return;
    const o = st.order;
    const want = o.seq[o.filled];
    if (b.dataset.bead === want) {
      o.filled++;
      AD.sfx.plop();
      document.querySelector('.braid').innerHTML = braidBeads(o);
      document.querySelectorAll('.bead.hint').forEach(x => x.classList.remove('hint'));
      if (o.filled >= o.seq.length) return success();
      const bd = A.bead(want);
      const p = [cap(bd.tr) + '!'];
      if (AD.en()) p.push({ t: bd.en + '!', lang: 'en-US' });
      p.push('Sırada hangisi var?');
      AD.speech.say(p);
    } else {
      mistake('orgu');
      U.shake(b);
      AD.speech.say(`Örüntüye bir daha bakalım: ${beadNames(o.seq.slice(0, o.filled))}...`);
      if (st.custWrong >= 2) hint(`[data-bead="${want}"]`);
    }
  }

  function success() {
    st.busy = true;
    clearTimeout(st.hideTimer);
    U.clearPrompt();
    AD.sfx.good();
    U.confetti(18);
    updateCust('joy');
    const cu = document.querySelector('.cust');
    if (cu) cu.classList.add('happy');
    st.idx++;
    const dot = document.querySelectorAll('.dots i')[st.idx - 1];
    if (dot) dot.classList.add('on');
    AD.store.state.stats.salon.customers++;
    AD.store.save();
    const parts = ['Teşekkürler! Çok mutlu oldum!'];
    if (AD.en()) parts.push({ t: 'Thank you!', lang: 'en-US' });
    parts.push(U.pick(U.PRAISE));
    AD.speech.say(parts);
    setTimeout(next, 3800);
  }

  function finish() {
    const S = AD.store.state;
    let earned = 1, up = false;
    S.starsTotal++;
    S.stats.salon.rounds++;
    if (st.mistakes === 0) {
      S.streaks.salon = (S.streaks.salon || 0) + 1;
      if (S.streaks.salon >= 2 && S.levels.salon < 5) {
        S.levels.salon++;
        S.streaks.salon = 0;
        S.starsTotal++;
        earned = 2;
        up = true;
      }
    } else {
      S.streaks.salon = 0;
      if (st.mistakes >= 3 && S.levels.salon > 1) S.levels.salon--;
    }
    AD.store.save();
    AD.app.inGame = false;
    AD.sfx.win();
    U.confetti(40);

    const ov = document.createElement('div');
    ov.className = 'reward';
    ov.innerHTML = `<div class="r-card">
      <div class="r-star">⭐</div>
      <div class="r-plus">+${earned}</div>
      ${up ? '<div class="r-up">🎀</div>' : ''}
      <div class="r-btns"><button class="act again" aria-label="Tekrar oyna">🔁</button><button class="act home" aria-label="Saraya dön">🏰</button></div>
    </div>`;
    document.querySelector('.screen').appendChild(ov);
    document.querySelectorAll('.stars b').forEach(b => { b.textContent = AD.store.stars(); });

    const parts = [earned === 2 ? 'Yaşasın! İki yıldız kazandın!' : 'Yaşasın! Bir yıldız kazandın!'];
    if (up) parts.push('Çok iyi çalıştın, yeni seviyeye geçtin!');
    if (AD.en()) parts.push({ t: 'Great job!', lang: 'en-US' });
    parts.push('Tekrar oynamak için dönen oka, saraya dönmek için saraya dokun.');
    U.prompt(parts);
    ov.querySelector('.again').onclick = () => { AD.sfx.tap(); AD.app.go(start); };
    ov.querySelector('.home').onclick = () => { AD.sfx.tap(); AD.app.go(AD.palace); };
  }

  return { start };
})();
