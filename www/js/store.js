// Kayıt: tüm ilerleme ve ayarlar yalnızca bu cihazda (localStorage) saklanır.
window.AD = window.AD || {};

AD.store = (function () {
  const KEY = 'asude-dunyasi-v1';

  const NAMES = {
    pamuk: 'Pamuk', minnos: 'Minnoş', bal: 'Bal', isilti: 'Işıltı',
    bambu: 'Bambu', findik: 'Fındık', pofuduk: 'Pofuduk', buzi: 'Buzi',
    gul: 'Prenses Gül', lale: 'Peri Prenses Lale', inci: 'Deniz Prensesi İnci',
    lily: 'Prenses Lily'
  };

  // Seviyeli oyunlar (1–5). Ebeveyn başlangıç seviyesini ayarlayabilir.
  const GAMES = {
    salon: 'Güzellik ve Saç Salonu', balon: 'Balo Balonları', simon: 'Prenses Diyor Ki', dans: 'Dans Sırası',
    balik: 'Balık Tutma', nilufer: 'Nilüfer Atlama', mantar: 'Mantar Toplama', saklambac: 'Saklambaç',
    pasta: 'Pasta Mutfağı', nokta: 'Nokta Birleştirme', sekil: 'Şekiller', muzik: 'Müzik Kulesi',
    lily: 'Lily ile İngilizce', hafiza: 'Deniz Kabuğu Hafıza', tabak: 'Sağlıklı Tabak', rutin: 'Günlük Rutinler',
    duygu: 'Duygular', yapboz: 'Yapboz', golge: 'Gölge Eşleştirme', harf: 'Harfler'
  };

  // Serbest anahtarlı alanlar (birleştirmede olduğu gibi alınır)
  const FREE = ['words', 'history', 'worn', 'mistakes'];

  function perGame(v) { const o = {}; Object.keys(GAMES).forEach(k => { o[k] = typeof v === 'function' ? v() : v; }); return o; }

  function defaults() {
    return {
      version: 1,
      childName: 'Asude',
      companion: null,
      names: Object.assign({}, NAMES),
      starsTotal: 0,
      starsSpent: 0,
      levels: perGame(1),
      streaks: perGame(0),
      settings: {
        speech: true, sfx: true, music: false, slow: false,
        english: 'words',   // off | words | lily
        limit: 0,           // dakika, 0 = sınırsız
        unlockAll: false
      },
      usage: { day: '', sec: 0 },
      history: {},          // 'YYYY-MM-DD' -> saniye
      seenUnlocks: [],
      mapPos: 'saray',
      owned: [],            // Giyinme Odası'ndan alınan eşyalar
      worn: {},             // karakter -> { head, dress, acc, shoes, special }
      album: [],            // kaydedilen kıyafet resimleri: { id, look, day }
      words: {},            // İngilizce kelime -> kaç kez duydu
      adventure: { day: '', id: '', done: [], rewarded: false },
      stats: {
        salon: { rounds: 0, customers: 0, mistakes: { oje: 0, toka: 0, sayi: 0, boya: 0, orgu: 0 } },
        games: perGame(() => ({ rounds: 0, correct: 0, wrong: 0, mistakes: {} }))
      }
    };
  }

  // Kayıtlı veriyi varsayılanların üzerine güvenli biçimde yerleştirir.
  function merge(base, data) {
    if (!data || typeof data !== 'object') return base;
    for (const k in data) {
      if (!(k in base)) continue;
      const b = base[k], d = data[k];
      if (FREE.includes(k) && d && typeof d === 'object' && !Array.isArray(d)) base[k] = d;
      else if (b && typeof b === 'object' && !Array.isArray(b) && d && typeof d === 'object' && !Array.isArray(d)) merge(b, d);
      else if (Array.isArray(b) && Array.isArray(d)) base[k] = d;
      else if (typeof d === typeof b || b === null) base[k] = d;
    }
    return base;
  }

  let state;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      state = merge(defaults(), raw ? JSON.parse(raw) : {});
    } catch (e) {
      state = defaults();
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* depolama dolu olabilir */ }
  }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function stars() { return state.starsTotal - state.starsSpent; }
  function name(id) {
    if (id === 'child') return (state.childName || '').trim() || 'Asude';
    return ((state.names[id] || '').trim()) || NAMES[id] || '';
  }
  function reset() { state = defaults(); save(); }
  function importData(obj) {
    if (!obj || obj.version !== 1) throw new Error('Geçersiz yedek dosyası');
    state = merge(defaults(), obj);
    save();
  }
  // İngilizce kelimeyi "duyuldu" olarak kaydeder (ilerleme raporu için)
  function word(w) {
    if (!w) return;
    w = String(w).toLowerCase().replace(/[!?.]/g, '').trim();
    if (!w || w.length > 24) return;
    state.words[w] = (state.words[w] || 0) + 1;
  }

  load();
  return {
    get state() { return state; },
    save, today, stars, name, reset, importData, word, NAMES, GAMES
  };
})();
