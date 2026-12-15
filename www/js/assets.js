// Resim varlıkları: www/img içindeki dosyalar img/manifest.js ile listelenir.
// Bir resim varsa çizimin (SVG) yerine o kullanılır; yoksa çizim görünür.
// manifest.js'i yenilemek için: node scripts/img-manifest.js
window.AD = window.AD || {};
AD.IMG = AD.IMG || {};
AD.asset = function (key) { const f = AD.IMG[key]; return f ? 'img/' + f : null; };
AD.assetImg = function (key, cls, alt) {
  const src = AD.asset(key);
  return src ? `<img class="${cls || ''}" src="${src}" alt="${alt || ''}" draggable="false">` : null;
};
// Karakter resimlerinde baş süsünün (taç vb.) yeri: dy = aşağı kaydırma, s = boyut (240x300 çizim ölçeğinde)
AD.IMG_FIT = {
  pamuk: { dy: 20, s: 0.85 }, minnos: { dy: -12, s: 0.9 }, bal: { dy: -16, s: 0.9 }, isilti: { dy: 0, s: 0.9 },
  bambu: { dy: -16, s: 0.9 }, findik: { dy: -10, s: 0.85 }, pofuduk: { dy: -27, s: 0.95 }, buzi: { dy: -27, s: 0.95 },
  gul: { dy: -23, s: 0.9 }, lale: { dy: -18, s: 0.9 }, inci: { dy: -21, s: 0.9 }, lily: { dy: -22, s: 0.9 }
};
