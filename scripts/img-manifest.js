// www/img içindeki resimleri listeler ve www/img/manifest.js dosyasını yazar.
// Dosya adı = anahtar: bg-saray.webp -> "bg-saray", char-gul-joy.webp -> "char-gul-joy"
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'www', 'img');
const files = fs.readdirSync(dir).filter(f => /\.(webp|png|jpg|jpeg)$/i.test(f)).sort();
const map = {};
for (const f of files) {
  const key = f.replace(/\.[^.]+$/, '');
  if (!map[key] || /\.webp$/i.test(f)) map[key] = f;
}
fs.writeFileSync(path.join(dir, 'manifest.js'),
  '// Otomatik üretilir: node scripts/img-manifest.js\nwindow.AD = window.AD || {}; AD.IMG = ' + JSON.stringify(map, null, 1) + ';\n');
console.log(Object.keys(map).length + ' resim listelendi.');
