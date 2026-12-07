// Ebeveyn bölümü: çarpma sorusuyla girilir.
AD.parent = (function () {
  const U = AD.ui;
  const ov = () => document.getElementById('overlay');
  let open = false;

  const CHAR_ORDER = ['pamuk', 'isilti', 'gul', 'minnos', 'bal', 'bambu', 'findik', 'pofuduk', 'buzi', 'lale', 'inci', 'lily'];

  function show(html) { const o = ov(); o.innerHTML = html; o.classList.add('show'); open = true; return o; }
  function close() {
    const o = ov();
    o.classList.remove('show');
    o.innerHTML = '';
    open = false;
    AD.app.afterParent();
  }

  function gate() {
    AD.speech.stop();
    U.clearPrompt();
    const a = 3 + U.rand(7), b = 3 + U.rand(7);
    let val = '', tries = 0;
    const o = show(`<div class="modal gate">
      <button class="g-close" aria-label="Kapat">✕</button>
      <div class="g-q">Ebeveyn girişi</div>
      <div class="g-eq">${a} × ${b} = <span class="g-val">?</span></div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
    </div>`);
    const out = o.querySelector('.g-val');
    o.querySelector('.g-close').onclick = close;
    o.querySelectorAll('[data-k]').forEach(btn => btn.onclick = () => {
      const k = btn.dataset.k;
      if (k === '⌫') val = val.slice(0, -1);
      else if (k === '✓') {
        if (+val === a * b) { panel(); return; }
        tries++;
        val = '';
        U.shake(o.querySelector('.modal'));
        if (tries >= 3) { close(); return; }
      } else if (val.length < 3) val += k;
      out.textContent = val || '?';
    });
  }

  function seg(attr, options, current) {
    return `<div class="seg">${options.map(([v, label]) => `<button data-${attr}="${v}" class="${String(v) === String(current) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  }
  function toggle(key, label) {
    const on = AD.store.state.settings[key];
    return `<label class="tg"><span>${label}</span><button data-tg="${key}" class="${on ? 'on' : ''}">${on ? 'Açık' : 'Kapalı'}</button></label>`;
  }

  const KIND = {
    renk: 'Renkler', sira: 'Sırayı hatırlama', oruntu: 'Örüntüler', rakam: 'Rakam tanıma', toplama: 'Toplama', sayi: 'Sayma',
    boyut: 'Büyük-küçük', farkli: 'Farklı olanı bulma', bulma: 'Saklambaç', sekil: 'Şekiller', golge: 'Gölgeler', konum: 'Konum (altı, üstü)',
    melodi: 'Melodi', ses: 'İnce-kalın ses', enstruman: 'Enstrümanlar', ingilizce: 'İngilizce', hafiza: 'Hafıza', isim: 'Yiyecek adları',
    grup: 'Gruplama', saglik: 'Sağlıklı seçim', duygu: 'Duyguları tanıma', yardim: 'Yardımlaşma', yer: 'Yapboz', harf: 'Harfler',
    dikkat: 'Dikkat (Prenses Diyor Ki)', dinleme: 'Dinleme', eksik: 'Eksik bırakma', isimRenk: 'Renk'
  };

  function report(S) {
    const G = AD.store.GAMES;
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      days.push([['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'][d.getDay()], Math.round((S.history[k] || 0) / 60)]);
    }
    const max = Math.max(10, ...days.map(d => d[1]));
    const week = days.reduce((a, d) => a + d[1], 0);
    const rows = Object.keys(G).map(id => {
      const g = S.stats.games[id] || { rounds: 0, correct: 0, wrong: 0 };
      const rounds = id === 'salon' ? S.stats.salon.rounds : g.rounds;
      return `<tr><td>${G[id]}</td><td>${S.levels[id]}</td><td>${rounds}</td><td>${g.correct || 0}</td><td>${g.wrong || 0}</td></tr>`;
    }).join('');
    const kinds = {}, conf = {};
    Object.keys(G).forEach(id => {
      const m = (S.stats.games[id] || {}).mistakes || {};
      Object.entries(m).forEach(([k, v]) => { if (k[0] === '~') conf[k.slice(1)] = (conf[k.slice(1)] || 0) + v; else kinds[k] = (kinds[k] || 0) + v; });
    });
    const sm = S.stats.salon.mistakes;
    kinds.renk = (kinds.renk || 0) + sm.oje; kinds.sayi = (kinds.sayi || 0) + sm.sayi; kinds.oruntu = (kinds.oruntu || 0) + sm.orgu; kinds.sira = (kinds.sira || 0) + sm.toka + sm.boya;
    const topK = Object.entries(kinds).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const topC = Object.entries(conf).filter(e => e[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const words = Object.entries(S.words).sort((a, b) => b[1] - a[1]);
    const adv = AD.game.adventure.today();
    return `<section><h2>İlerleme raporu</h2>
        <p>Bu hafta toplam: <b>${week} dk</b> · Toplam yıldız: <b>${S.starsTotal}</b> (harcanan ${S.starsSpent}) · Albüm: ${S.album.length} resim</p>
        <div class="week">${days.map(d => `<div class="wd"><div class="wbar" style="height:${Math.round(d[1] / max * 100)}%"></div><b>${d[1]}</b><span>${d[0]}</span></div>`).join('')}</div>
        <p>Günün Macerası: <b>${U.esc(typeof adv.title === 'function' ? adv.title() : adv.title)}</b> · ${S.adventure.done.length}/${adv.steps.length} ${S.adventure.rewarded ? '✓' : ''}</p>
        <h3>Zorlandığı konular</h3>
        ${topK.length ? `<ul>${topK.map(([k, v]) => `<li>${KIND[k] || k}: ${v} kez</li>`).join('')}</ul>` : '<p class="note">Henüz yeterli veri yok.</p>'}
        ${topC.length ? `<h3>Karıştırdıkları</h3><ul>${topC.map(([k, v]) => `<li>${U.esc(k)} (${v} kez)</li>`).join('')}</ul>` : ''}
        <h3>Duyduğu İngilizce kelimeler (${words.length})</h3>
        <p class="words">${words.length ? words.slice(0, 80).map(([w, n]) => `<span>${U.esc(w)} <i>${n}</i></span>`).join('') : 'Henüz yok.'}</p>
        <h3>Oyunlar</h3>
        <table class="stats"><tr><th>Oyun</th><th>Seviye</th><th>Tur</th><th>Doğru</th><th>Yanlış</th></tr>${rows}</table>
      </section>`;
  }

  function panel() {
    const S = AD.store.state, st = S.settings;
    const minutes = Math.floor(S.usage.day === AD.store.today() ? S.usage.sec / 60 : 0);
    const voiceOk = AD.speech.hasTurkish();
    const G = AD.store.GAMES;
    const o = show(`<div class="pp">
      <header><h1>Ebeveyn Ayarları</h1><button class="pp-close">Kapat ✓</button></header>

      <section><h2>Günlük oyun süresi</h2>
        <p>Bugün oynanan: <b>${minutes} dk</b></p>
        <div class="stepper"><button data-lim="-5">−</button><b>${st.limit ? st.limit + ' dk' : 'Sınırsız'}</b><button data-lim="5">+</button></div>
        <p class="note">Süre dolunca oyun dinlenme ekranına geçer; oynanan tur yarıda kesilmez. Her 15 dakikada bir kısa göz molası verilir.</p>
        <button class="pbtn" data-act="resetDay">Bugünkü süreyi sıfırla</button>
      </section>

      ${report(S)}

      <section><h2>İsimler</h2>
        <label class="field"><span>Çocuğun adı</span><input data-name="child" value="${U.esc(S.childName)}" maxlength="24"></label>
        ${CHAR_ORDER.map(id => `<label class="field"><span>${U.esc(AD.store.NAMES[id])}</span><input data-name="${id}" value="${U.esc(S.names[id] || '')}" maxlength="30"></label>`).join('')}
        <p class="note">Boş bırakılan isim varsayılana döner. Arkadaş seçimi: ${U.esc(S.companion ? AD.store.name(S.companion) : 'henüz seçilmedi')} <button class="pbtn small" data-act="reselect">Yeniden seçtir</button></p>
      </section>

      <section><h2>Zorluk (başlangıç seviyeleri)</h2>
        <p class="note">Oyunlar kendini ayarlar: art arda iki hatasız turda seviye yükselir, bir turda üç yanlışta bir seviye iner.</p>
        <table class="lvls">${Object.keys(G).map(id => `<tr><td>${G[id]}</td><td>${seg('lvl-' + id, [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], S.levels[id])}</td></tr>`).join('')}</table>
      </section>

      <section><h2>İngilizce</h2>
        ${seg('en', [['off', 'Kapalı'], ['words', 'Kelimeler yanında'], ['lily', 'Lily ile pratik']], st.english)}
        <p class="note">"Kelimeler yanında": doğru cevaptan sonra İngilizcesi de söylenir ("Pembe! Pink!"). "Lily ile pratik": buna ek olarak İngiliz Bahçesi yıldız beklemeden açılır. Lily'nin bahçesindeki oyun her zaman İngilizcedir.</p>
      </section>

      <section><h2>Ses</h2>
        ${toggle('speech', 'Konuşma')}
        ${toggle('sfx', 'Efekt sesleri')}
        ${toggle('music', 'Arka plan müziği')}
        ${toggle('slow', 'Yavaş konuşma')}
        <button class="pbtn" data-act="testVoice">Sesi dene</button>
        ${voiceOk ? '' : '<p class="note warn">Bu cihazda Türkçe metin okuma sesi bulunamadı. Tabletin ayarlarında "Metin okuma çıkışı" bölümünden Türkçe ses verisini indirin.</p>'}
      </section>

      <section><h2>Mekânlar</h2>
        ${toggle('unlockAll', 'Tüm mekânları aç')}
        <p class="note">Kapalıyken mekânlar yıldızla açılır: Peri Kulesi 5, İngiliz Bahçesi 10, Deniz Sarayı 15, Çayır Evi 20, Ağaç Ev 25, Kütüphane 30.</p>
      </section>

      <section><h2>Yedekleme</h2>
        <button class="pbtn" data-act="export">Yedeği al</button>
        <label class="pbtn file">Yedek dosyası yükle<input type="file" accept="application/json,.json"></label>
        <div class="backup hidden">
          <p class="note">Yedek indirilemezse bu metni kopyalayıp güvenli bir yere kaydedin.</p>
          <textarea class="bk-out" readonly></textarea>
          <button class="pbtn small" data-act="copy">Kopyala</button>
        </div>
        <p class="note">Ya da kaydettiğiniz yedek metnini buraya yapıştırın:</p>
        <textarea class="bk-in" placeholder="Yedek metni"></textarea>
        <button class="pbtn small" data-act="paste">Yapıştırılanı yükle</button>
        <p class="note import-msg"></p>
      </section>

      <section><h2>Sıfırlama</h2>
        <button class="pbtn danger" data-act="resetAll">Tüm ilerlemeyi sıfırla</button>
      </section>

      <p class="note">Bu oyun internete bağlanmaz; reklam ve satın alma içermez. Tüm veriler yalnızca bu cihazda saklanır.</p>
    </div>`);

    const save = () => AD.store.save();
    o.querySelector('.pp-close').onclick = close;
    o.querySelectorAll('[data-lim]').forEach(b => b.onclick = () => {
      st.limit = Math.max(0, Math.min(180, st.limit + (+b.dataset.lim)));
      save(); keepScroll(panel);
    });
    o.querySelectorAll('[data-name]').forEach(inp => inp.onchange = () => {
      const v = inp.value.trim();
      if (inp.dataset.name === 'child') S.childName = v || 'Asude';
      else S.names[inp.dataset.name] = v || AD.store.NAMES[inp.dataset.name];
      save();
    });
    Object.keys(AD.store.GAMES).forEach(id => o.querySelectorAll(`[data-lvl-${id}]`).forEach(b => b.onclick = () => { S.levels[id] = +b.getAttribute('data-lvl-' + id); S.streaks[id] = 0; save(); keepScroll(panel); }));
    o.querySelectorAll('[data-en]').forEach(b => b.onclick = () => { st.english = b.dataset.en; save(); keepScroll(panel); });
    o.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { st[b.dataset.tg] = !st[b.dataset.tg]; save(); if (b.dataset.tg === 'music') AD.sfx.music(st.music); keepScroll(panel); });

    o.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'resetDay') { S.usage.sec = 0; save(); keepScroll(panel); }
      if (a === 'reselect') { S.companion = null; save(); close(); }
      if (a === 'testVoice') AD.speech.say(['Merhaba! Ben Asude\'nin oyun arkadaşıyım.', { t: 'Hello! Pink, blue, yellow.', lang: 'en-US' }]);
      if (a === 'export') exportData(o);
      if (a === 'copy') {
        const t = o.querySelector('.bk-out');
        t.select();
        (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(
          () => { b.textContent = 'Kopyalandı ✓'; },
          () => { b.textContent = 'Metni seçip elle kopyalayın'; });
      }
      if (a === 'paste') {
        const msg = o.querySelector('.import-msg');
        try { AD.store.importData(JSON.parse(o.querySelector('.bk-in').value)); msg.textContent = 'Yedek yüklendi.'; setTimeout(() => keepScroll(panel), 600); }
        catch (e) { msg.textContent = 'Bu metin okunamadı. Oyunun verdiği yedek metnini yapıştırın.'; }
      }
      if (a === 'resetAll') {
        // Açılır pencere yerine ikinci dokunuşla onay
        if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Emin misiniz? Silmek için tekrar dokunun'; return; }
        AD.store.reset(); close();
      }
    });
    o.querySelector('input[type=file]').onchange = e => importData(e.target.files[0], o.querySelector('.import-msg'));
  }

  function keepScroll(fn) {
    const box = ov().querySelector('.pp');
    const y = box ? box.scrollTop : 0;
    fn();
    const nb = ov().querySelector('.pp');
    if (nb) nb.scrollTop = y;
  }

  function exportData(o) {
    const text = JSON.stringify(AD.store.state);
    const box = o.querySelector('.backup');
    box.classList.remove('hidden');
    box.querySelector('.bk-out').value = text;
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `asude-yedek-${AD.store.today()}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function importData(file, msg) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        AD.store.importData(JSON.parse(r.result));
        msg.textContent = 'Yedek yüklendi.';
        setTimeout(() => keepScroll(panel), 600);
      } catch (e) {
        msg.textContent = 'Bu dosya okunamadı. Oyunun indirdiği yedek dosyasını seçin.';
      }
    };
    r.readAsText(file);
  }

  return { gate, panel, isOpen: () => open };
})();
