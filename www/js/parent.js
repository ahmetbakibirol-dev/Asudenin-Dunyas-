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

  function panel() {
    const S = AD.store.state, st = S.settings, m = S.stats.salon.mistakes;
    const minutes = Math.floor(S.usage.day === AD.store.today() ? S.usage.sec / 60 : 0);
    const voiceOk = AD.speech.hasTurkish();
    const o = show(`<div class="pp">
      <header><h1>Ebeveyn Ayarları</h1><button class="pp-close">Kapat ✓</button></header>

      <section><h2>Günlük oyun süresi</h2>
        <p>Bugün oynanan: <b>${minutes} dk</b></p>
        <div class="stepper"><button data-lim="-5">−</button><b>${st.limit ? st.limit + ' dk' : 'Sınırsız'}</b><button data-lim="5">+</button></div>
        <p class="note">Süre dolunca oyun dinlenme ekranına geçer; oynanan tur yarıda kesilmez. Her 15 dakikada bir kısa göz molası verilir.</p>
        <button class="pbtn" data-act="resetDay">Bugünkü süreyi sıfırla</button>
      </section>

      <section><h2>İsimler</h2>
        <label class="field"><span>Çocuğun adı</span><input data-name="child" value="${U.esc(S.childName)}" maxlength="24"></label>
        ${CHAR_ORDER.map(id => `<label class="field"><span>${U.esc(AD.store.NAMES[id])}</span><input data-name="${id}" value="${U.esc(S.names[id] || '')}" maxlength="30"></label>`).join('')}
        <p class="note">Boş bırakılan isim varsayılana döner. Arkadaş seçimi: ${U.esc(S.companion ? AD.store.name(S.companion) : 'henüz seçilmedi')} <button class="pbtn small" data-act="reselect">Yeniden seçtir</button></p>
      </section>

      <section><h2>Zorluk: Güzellik ve Saç Salonu</h2>
        <p>Şu anki seviye: <b>${S.levels.salon}</b></p>
        ${seg('lvl', [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], S.levels.salon)}
        <p class="note">1: oje · 2: oje ve toka · 3: siparişi akılda tutma · 4: örgü örüntüsü · 5: üç parçalı sipariş. Oyun sonra kendini ayarlar.</p>
      </section>

      <section><h2>İngilizce</h2>
        ${seg('en', [['off', 'Kapalı'], ['words', 'Kelimeler yanında'], ['lily', 'Lily ile pratik']], st.english)}
        <p class="note">Lily ile pratik, İngiliz Bahçesi eklendiğinde çalışacak.</p>
      </section>

      <section><h2>Ses</h2>
        ${toggle('speech', 'Konuşma')}
        ${toggle('sfx', 'Efekt sesleri')}
        ${toggle('slow', 'Yavaş konuşma')}
        <button class="pbtn" data-act="testVoice">Sesi dene</button>
        ${voiceOk ? '' : '<p class="note warn">Bu cihazda Türkçe metin okuma sesi bulunamadı. Tabletin ayarlarında "Metin okuma çıkışı" bölümünden Türkçe ses verisini indirin.</p>'}
      </section>

      <section><h2>Mekânlar</h2>
        ${toggle('unlockAll', 'Tüm mekânları aç')}
      </section>

      <section><h2>İlerleme</h2>
        <table class="stats">
          <tr><td>Toplam yıldız</td><td>${S.starsTotal}</td></tr>
          <tr><td>Güzellik Salonu turları</td><td>${S.stats.salon.rounds}</td></tr>
          <tr><td>Mutlu edilen müşteri</td><td>${S.stats.salon.customers}</td></tr>
          <tr><td>Zorlandığı: oje rengi</td><td>${m.oje}</td></tr>
          <tr><td>Zorlandığı: toka türü</td><td>${m.toka}</td></tr>
          <tr><td>Zorlandığı: toka sayısı</td><td>${m.sayi}</td></tr>
          <tr><td>Zorlandığı: yüz boyası</td><td>${m.boya}</td></tr>
          <tr><td>Zorlandığı: örgü örüntüsü</td><td>${m.orgu}</td></tr>
        </table>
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
    o.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { S.levels.salon = +b.dataset.lvl; S.streaks.salon = 0; save(); keepScroll(panel); });
    o.querySelectorAll('[data-en]').forEach(b => b.onclick = () => { st.english = b.dataset.en; save(); keepScroll(panel); });
    o.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { st[b.dataset.tg] = !st[b.dataset.tg]; save(); keepScroll(panel); });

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

  return { gate, isOpen: () => open };
})();
