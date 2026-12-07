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

  function defaults() {
    return {
      version: 1,
      childName: 'Asude',
      companion: null,
      names: Object.assign({}, NAMES),
      starsTotal: 0,
      starsSpent: 0,
      levels: { salon: 1 },
      streaks: { salon: 0 },
      settings: {
        speech: true, sfx: true, slow: false,
        english: 'words',   // off | words | lily
        limit: 0,           // dakika, 0 = sınırsız
        unlockAll: false
      },
      usage: { day: '', sec: 0 },
      seenUnlocks: [],
      mapPos: 'saray',
      stats: {
        salon: { rounds: 0, customers: 0, mistakes: { oje: 0, toka: 0, sayi: 0, boya: 0, orgu: 0 } }
      }
    };
  }

  // Kayıtlı veriyi varsayılanların üzerine güvenli biçimde yerleştirir.
  function merge(base, data) {
    if (!data || typeof data !== 'object') return base;
    for (const k in data) {
      if (!(k in base)) continue;
      const b = base[k], d = data[k];
      if (b && typeof b === 'object' && !Array.isArray(b) && d && typeof d === 'object' && !Array.isArray(d)) merge(b, d);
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

  load();
  return {
    get state() { return state; },
    save, today, stars, name, reset, importData, NAMES
  };
})();
