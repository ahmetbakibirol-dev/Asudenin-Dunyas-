# Gemini ile görsel üretimi

İş 6 parçaya bölündü. Her parçayı Gemini'de üretip bana gönderiyorsunuz; ben oyuna yerleştirip ekran görüntüsüyle size gösteriyorum, sonra bir sonraki parçaya geçiyoruz.

| Parça | İçerik | Görsel |
|---|---|---|
| 1 | Stil denemesi: harita arka planı + Pamuk | 2 |
| 2 | Harita binaları | 11 |
| 3 | Mekân arka planları | 11 |
| 4 | Karakterler A: Pamuk (sevinçli), Minnoş, Bal, Işıltı, Bambu, Fındık | 11 |
| 5 | Karakterler B: Pofuduk, Buzi, Gül, Lale, İnci, Lily | 12 |
| 6 | Oyun nesneleri | 9 |

## Nasıl üretilir

1. Gemini'de (gemini.google.com) yeni bir sohbet açın ve modeli resim üretebilen sürüme alın.
2. Aşağıdaki komutu olduğu gibi kopyalayıp yapıştırın. Her komut kendi başına tamamdır.
3. Beğenmezseniz aynı sohbette "daha sevimli olsun", "renkler daha pastel olsun" gibi düzeltme isteyin.
4. Resmi indirin ve **komutun üstündeki dosya adıyla** kaydedin (ör. `bg-map.png`).
5. Bir parça bitince dosyaları zip yapıp bana gönderin.

**Stil referansı:** Onaylanan harita resmini (`bg-map.png`) bütün komutlarla birlikte Gemini'ye yükleyin; komutlardaki "the attached map image" bu resimdir. Böylece her şey haritayla aynı yumuşak, elle boyanmış masal kitabı stilinde olur.

**Tutarlılık için önemli:** Parça 1'de onaylanan Pamuk resmini, karakter parçalarında (4 ve 5) harita resmiyle birlikte Gemini'ye yükleyin. Komutlarda "the attached reference image" diye geçen yer Pamuk resmidir. Böylece bütün karakterler aynı stilde olur.

**Arka plan rengi:** Gemini gerçek şeffaf arka plan yapamıyor. Bu yüzden karakter, bina ve nesneler düz yeşil (bazıları düz pembe) zemin üzerine üretilir; zemini ben temizlerim. Zeminde gölge, desen veya kareli şeffaflık görüntüsü olmamalı. Olursa "background must be one flat solid color, no shadow, no pattern" diye düzeltin.

---

## Parça 1: Stil denemesi (2 görsel)

Bu ikisi gelince oyuna koyup size gösteririm. Stili beğenirseniz diğer parçalara geçeriz.

**bg-map.png**
```
Create a 16:9 landscape image. A wide magical fairy-tale kingdom landscape seen from slightly above, for a children's game map: rolling green flower meadows, a winding sparkling blue river with a small wooden bridge, soft rounded hills, distant snowy pastel mountains, a waterfall on the far right, a soft rainbow and two pink hot air balloons in a bright blue sky with fluffy white clouds. Leave open, evenly spread grassy areas across the whole picture because buildings will be placed on top later. No buildings, no castles, no houses, no characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl. Bright but soft pastel palette: pink, lilac, sky blue, cream and gold. Soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**char-pamuk-happy.png**
```
Create a 4:5 portrait image. A cute fluffy white baby bunny girl character named Pamuk for a 4-year-old's game: long upright ears with pink insides, big sparkly purple eyes, rosy cheeks, small pink nose, gentle happy smile. She wears a puffy pink princess dress with a bow at the waist, and stands upright on two legs. Full body, front view, centered, arms slightly open at her sides. Child proportions: big head; the head fills the top half of the image, the feet touch near the bottom edge, small empty margin on all sides. Soft hand-painted 2D storybook illustration style, matching the attached map image, soft lighting, pastel colors. Background: one flat solid pure green color (#00FF00), no shadow on the ground, no pattern, no other objects. No text, no logo, no watermark.
```

---

## Parça 2: Harita binaları (11 görsel)

Hepsi kare (1:1), düz yeşil zeminde, tek bina. Her komutun sonu aynı.

**bld-saray.png**
```
Create a 1:1 square image. A pink fairy-tale princess castle with lilac cone-shaped towers, small pink and yellow flags, a glowing golden arched gate, little windows and tiny flowers at its base. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no ground, no shadow, no pattern. No text, no logo, no watermark.
```

**bld-gol.png** (Kristal Göl)
```
Create a 1:1 square image. A small round crystal-clear magical lake with a white swan floating on it, a tiny white gazebo with a lilac dome beside it, cattails and sparkling crystals at the edge. One single compact scene, centered, with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-orman.png** (Fısıltı Ormanı)
```
Create a 1:1 square image. A small cluster of cute round green trees and pine trees with two little red-and-white spotted mushroom houses with tiny doors and windows. One single compact group, centered, with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-cicek.png** (Çiçek Sarayı)
```
Create a 1:1 square image. A small cream and pink flower palace covered with roses and climbing flowers, pink pointed roofs, a big yellow flower above the door. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-bulut.png** (Bulut Sarayı)
```
Create a 1:1 square image. A small white and lilac palace with blue and purple pointed towers sitting on top of a big fluffy white cloud, tiny golden stars around it. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-peri.png** (Peri Kulesi)
```
Create a 1:1 square image. A tall slender fairy tower made of white stone with a purple cone roof, a little pink flag, round windows glowing softly, ivy and tiny flowers climbing up, a few sparkles around the top. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-lily.png** (İngiliz Bahçesi)
```
Create a 1:1 square image. A charming English garden entrance: a white arched rose arbor covered in pink and white roses, neatly trimmed round green hedges on both sides, a little garden path going through the arch. One single compact scene, centered, with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-deniz.png** (Deniz Sarayı)
```
Create a 1:1 square image. A small sea palace shaped like a big pink scallop shell with turquoise and pearl-white domes, standing on a little round pool of sparkling blue water with tiny bubbles. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-cayir.png** (Çayır Evi)
```
Create a 1:1 square image. A cozy little cottage with cream walls, a warm red-orange roof, a chimney, a wooden door, flower boxes under the windows and a few flowers in front. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-agac.png** (Ağaç Ev)
```
Create a 1:1 square image. A big round leafy tree with a cute wooden treehouse with a pink roof built in its branches, a little rope ladder hanging down. One single tree, centered, whole tree visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**bld-kutuphane.png** (Saray Kütüphanesi)
```
Create a 1:1 square image. A small elegant palace library building with cream columns, a light blue roof, a big round window showing an open book symbol, golden details and a few flowers at the steps. One single building, centered, whole building visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

---

## Parça 3: Mekân arka planları (11 görsel)

Hepsi 16:9, tam dolu manzara. Ortası sade olmalı, çünkü oyun kartları ve karakterler üstüne gelir.

**bg-saray.png** (Pembe Saray içi)
```
Create a 16:9 landscape image. Inside a pink princess ballroom: tall arched windows with soft light, pink curtains with golden tassels, a crystal chandelier at the top, a shiny pink marble floor, a round pink carpet with a golden border in the lower middle. Keep the center of the image calm and uncluttered. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel pink, lilac, cream and gold, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-gol.png** (Kristal Göl)
```
Create a 16:9 landscape image. A sunny magical lake: a large calm sparkling blue lake filling the lower part, green grassy shores with cattails, round trees and pine trees, two white swans far in the back, soft hills and fluffy clouds in a blue sky. Keep the center of the lake calm and open. No characters, no people, no buildings. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors, gentle sparkles on the water. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-orman.png** (Fısıltı Ormanı)
```
Create a 16:9 landscape image. A friendly sunny forest clearing: soft green grass with small flowers in the front, round leafy trees and pine trees around the edges, a few red-and-white mushrooms, light rays coming through the leaves, a light blue sky. The middle of the clearing is open grass. No characters, no animals, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-cicek.png** (Çiçek Sarayı bahçesi)
```
Create a 16:9 landscape image. The flower garden in front of a cream and pink flower palace: the palace is in the background center, colorful flower beds of pink, purple, yellow and white flowers in the front, green grass, a light pink sky with fluffy clouds. The lower middle area is open grass. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-bulut.png** (Bulut Sarayı)
```
Create a 16:9 landscape image. A dreamy sky world above the clouds: a big soft pastel rainbow arching across the sky, fluffy white clouds at the bottom like a floor, a small lilac cloud palace far in the background center, tiny twinkling stars, a gradient sky from light blue to soft pink. Keep the center open and soft. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-peri.png** (Peri Kulesi içi)
```
Create a 16:9 landscape image. Inside a round magical fairy tower music room: curved lilac stone walls, tall arched windows showing a twilight sky with stars, floating golden music notes and soft glowing lights, a few plants and flowers along the walls, a smooth wooden floor. Keep the center open. No characters, no people, no instruments in the middle. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, soft pastel lilac, pink and gold. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-lily.png** (İngiliz Bahçesi)
```
Create a 16:9 landscape image. A charming English garden: a green lawn in the front, neatly trimmed round hedges, a white rose arbor, pink and white roses, a little white garden bench and a small teapot on a table far to the side, a sunny blue sky. The center of the lawn is open. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-deniz.png** (Deniz Sarayı)
```
Create a 16:9 landscape image. An underwater sea palace world: soft turquoise water with light rays from above, a pearl-white and turquoise shell palace in the far background, pink and coral seaweed and corals at the sides, a sandy floor with a few shells and pearls, small bubbles rising. Keep the center open water. No characters, no fish in the center, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, soft pastel turquoise, pink and pearl colors. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-cayir.png** (Çayır Evi)
```
Create a 16:9 landscape image. A sunny countryside meadow in front of a cozy cottage: the cottage with a red-orange roof is on the left side, a wooden fence, a little vegetable garden, flowers, green rolling hills and a blue sky with clouds. The middle and right are open grass. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, bright but soft pastel colors. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-agac.png** (Ağaç Ev içi)
```
Create a 16:9 landscape image. Inside a cozy wooden treehouse room: warm honey-colored wooden plank walls, a big round window on the right showing blue sky and leaves, colorful little bunting flags strung across the top, a pink round rug on the wooden floor, a few toys on a shelf at the side. Keep the center wall calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, warm soft pastel colors. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-kutuphane.png** (Saray Kütüphanesi içi)
```
Create a 16:9 landscape image. Inside a magical palace library: tall cream and light blue bookshelves with colorful book spines (no readable letters), a tall arched window with soft light, a cozy pink reading armchair at the side, floating sparkles, a soft carpet on the floor. Keep the center open. No characters, no people. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old girl, soft pastel colors. No text, no letters, no readable writing, no logos, no buttons, no frame, no watermark.
```

---

## Parça 4: Karakterler A (11 görsel)

Her komutla birlikte onaylanan **Pamuk** resmini yükleyin. Her karakterin iki hali var:
- **happy:** sakin, tatlı gülümseme
- **joy:** ağzı açık kahkaha, gözler mutlulukla kısık

İkinci hali aynı sohbette şöyle isteyin: `Same character, same pose and framing, but laughing with joy: open happy mouth, eyes squeezed happily.`

Ortak çerçeve cümlesi her komutta var, değiştirmeyin.

**char-pamuk-joy.png**
```
Using the attached reference image, create the same bunny character Pamuk, same pose, framing and size, but laughing with joy: open happy mouth, eyes squeezed happily. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-minnos-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute fluffy white kitten girl named Minnoş: pointy ears with pink insides, big sparkly green eyes, rosy cheeks, a long white tail, gentle happy smile, wearing a puffy light blue princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-bal-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute honey-brown teddy bear girl named Bal: round ears, light cream muzzle, big sparkly brown eyes, rosy cheeks, gentle happy smile, wearing a puffy soft yellow princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**char-isilti-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute white baby unicorn girl named Işıltı standing upright on two legs like the reference: a golden spiral horn, a fluffy pastel rainbow mane and tail, big sparkly purple eyes, rosy cheeks, gentle happy smile, wearing a puffy lilac princess dress with a bow. Full body, front view, centered, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-bambu-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute baby panda girl named Bambu: black round ears, black eye patches, big sparkly dark eyes, rosy cheeks, black arms, gentle happy smile, wearing a puffy mint green princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**char-findik-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute orange baby fox girl named Fındık: pointy ears, white cheeks and muzzle, big sparkly amber eyes, a fluffy orange tail with a white tip, gentle happy smile, wearing a puffy light blue princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

---

## Parça 5: Karakterler B (12 görsel)

Yine Pamuk resmini yükleyin ve her biri için happy ve joy hallerini üretin.

**char-pofuduk-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute baby lamb girl named Pofuduk: a fluffy curly cream-white wool cap on her head, soft beige face, floppy ears, big sparkly brown eyes, rosy cheeks, gentle happy smile, wearing a puffy pink princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-buzi-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute baby penguin girl named Buzi: dark navy blue head and flippers, white face, a small orange beak, big sparkly eyes, rosy cheeks, gentle happy smile, wearing a puffy coral pink princess dress with a bow, small orange feet. Full body, front view, centered, standing, flippers slightly open. Big head filling the top half, feet near the bottom edge. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-gul-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute little princess girl named Gül, about 5 years old: long wavy chestnut brown hair, a small golden crown with pink and blue jewels, big sparkly brown eyes, rosy cheeks, gentle happy smile, wearing a puffy pink princess ball gown with short puffed sleeves and a bow at the waist. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Modest, age-appropriate. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-lale-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute little fairy princess girl named Lale, about 5 years old: chin-length bob haircut in lilac purple, a crown of small colorful flowers, small translucent pastel fairy wings on her back, big sparkly violet eyes, rosy cheeks, gentle happy smile, wearing a puffy lilac princess dress with a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Modest, age-appropriate. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

**char-inci-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute little sea princess girl named İnci, about 5 years old: warm brown skin, long wavy black hair, a pink seashell tiara with pearls, big sparkly dark brown eyes, rosy cheeks, gentle happy smile, wearing a puffy turquoise princess dress with a pearl belt and a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Modest, age-appropriate. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure magenta color (#FF00FF), no shadow, no pattern. No text, no logo, no watermark.
```

**char-lily-happy.png** (sonra -joy)
```
Create a 4:5 portrait image in exactly the same style, pose, proportions and framing as the attached reference image. A cute little English girl named Lily, about 5 years old: golden blonde hair in two pigtails tied with pink bows, a big pink bow on top, big sparkly blue eyes, light freckles, rosy cheeks, gentle happy smile, wearing a light pink princess dress with a white collar and a bow. Full body, front view, centered, standing, arms slightly open. Big head filling the top half, feet near the bottom edge. Modest, age-appropriate. Soft hand-painted 2D storybook illustration style, matching the attached map image. Background: one flat solid pure green color (#00FF00), no shadow, no pattern. No text, no logo, no watermark.
```

---

## Parça 6: Oyun nesneleri (9 görsel)

Hepsi kare (1:1), tek nesne, ortada.

| Dosya | Nesne | Zemin |
|---|---|---|
| obj-strawberry.png | one shiny red strawberry with green leaves | yeşil |
| obj-candle.png | one tall birthday candle with light blue and white stripes and a small flame | yeşil |
| obj-cream.png | one pastry piping bag with pink whipped cream swirl | yeşil |
| obj-crown.png | one small golden princess crown with pink and blue jewels | yeşil |
| obj-shell.png | one pink scallop seashell with a small pearl | yeşil |
| obj-basket.png | one empty woven wicker basket with a handle | yeşil |
| obj-tree.png | one round leafy green tree with a few small pink fruits | pembe |
| obj-bush.png | one round green bush with a few pink and yellow flowers | pembe |
| obj-lilypad.png | one round green lily pad with a small pink water lily flower, seen from slightly above | pembe |

Komut kalıbı (köşeli parantezleri tablodan doldurun; yeşil zemin için `pure green color (#00FF00)`, pembe zemin için `pure magenta color (#FF00FF)` yazın):
```
Create a 1:1 square image. [NESNE], single object, centered, whole object visible with empty margin around it. Soft hand-painted 2D storybook illustration style, matching the attached map image for a 4-year-old's game, soft pastel colors, soft lighting. Background: one flat solid [ZEMİN], no shadow, no pattern. No text, no logo, no watermark.
```

---

## Bilinen sınırlar

- Güzellik Salonu ve Giyinme Odası'nda karakterler çizim olarak kalır. Oje, toka ve elbise gibi katmanlar çizimin üzerine kurulu; hazır bir resmin üstüne doğru giydirilemez.
- Taç gibi baş süsleri ise her ekranda resmin üstüne çizilir.
- Balon, balık, çan ve şekiller farklı renklere boyanabilmesi için çizim olarak kalır.
