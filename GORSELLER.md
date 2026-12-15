# Görsel üretim listesi (Pollo AI, Nano Banana 3)

Resimler `www/img/` klasörüne konur ve `node scripts/img-manifest.js` çalıştırılır.
Bir resim varsa oyun çizimin yerine onu gösterir; olmayanlar çizim olarak kalır.
Dosyalar WebP'ye çevrilip küçültülür (arka plan 1920 px, karakter 720 px, nesne 384 px genişlik).

## Ortak stil cümlesi (her komutun sonuna)

> Cute high-quality 3D storybook animation style for a 4-year-old girl's educational game. Bright but soft pastel palette: pink, lilac, sky blue, cream and gold. Rounded friendly shapes, soft lighting, gentle sparkles, soft shadows. No text, no letters, no logos, no UI, no buttons, no watermark.

## Kurallar

- Arka planlar: 16:9, 2K, yazısız, binasız; ortası sade (kartlar ve düğmeler üstüne gelir).
- Karakterler: 4:5, şeffaf arka plan, tam boy, önden, ayakta, kollar hafif açık; büyük kafa (çocuk oranları): kafa resmin üst yarısında, ayaklar alt kenara yakın. Hep aynı çerçeve, böylece taç ve takılar doğru yere oturur.
- Binalar ve nesneler: 1:1, şeffaf arka plan, ortada tek nesne, kenarlarda boşluk.
- Tutarlılık: önce karakter örnekleri onaylanır, sonra her karakter komutuna onaylanan resim referans olarak eklenir.

## Liste

| Grup | Dosya adları | Adet | Kredi |
|---|---|---|---|
| Arka planlar | bg-map, bg-saray, bg-gol, bg-orman, bg-cicek, bg-bulut, bg-peri, bg-lily, bg-deniz, bg-cayir, bg-agac, bg-kutuphane | 12 | 48 |
| Harita binaları | bld-saray, bld-gol, bld-orman, bld-cicek, bld-bulut, bld-peri, bld-lily, bld-deniz, bld-cayir, bld-agac, bld-kutuphane | 11 | 22 |
| Karakterler (mutlu + sevinçli) | char-<id>-happy, char-<id>-joy: pamuk, minnos, bal, isilti, bambu, findik, pofuduk, buzi, gul, lale, inci, lily | 24 | 48 |
| Oyun nesneleri | çilek, mum, pasta, mantar, kabuk, çan, ağaç, çalı, sepet, balık... | ~25 | ~50 |
| **Toplam** | | **~72** | **~170** |

Salon ve Giyinme Odası karakterleri çizim olarak kalır, çünkü oje, toka, elbise gibi katmanlar çizim üzerine kurulu.

## Komut örnekleri

**bg-map:** A wide fairy-tale kingdom landscape seen from slightly above: rolling flower meadows, a winding sparkling river with a small wooden bridge, soft hills, distant snowy pastel mountains, a waterfall on the right, a faint rainbow and two pink hot air balloons in a blue sky with fluffy clouds. Open grassy areas spread evenly across the image for placing buildings later. No buildings, no castles, no characters.

**bld-saray:** A pink fairy-tale princess castle with lilac pointed towers, small flags, a glowing golden gate and tiny flowers at its base, isolated on transparent background.

**char-pamuk-happy:** Pamuk, a fluffy white baby bunny with long ears, big sparkly eyes, rosy cheeks, wearing a pink puffy princess dress with a bow, standing, smiling. Full body, front view, transparent background.
