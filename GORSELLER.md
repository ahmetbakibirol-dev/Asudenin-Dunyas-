# Gemini ile bütün görseller (toplu)

Gemini her istekte tek resim üretir. İşi hızlandırmak için benzer görselleri **tek bir sayfada toplu** istiyoruz (ör. 6 karakter bir resimde); sayfaları ben keserim. Böylece 55 görsel yerine **20 istek** yeterli. Harita ve Pamuk zaten hazır.

| Sıra | Dosya | İçerik | Gemini'ye yüklenecek resim |
|---|---|---|---|
| 1 | sayfa-bina-1.png | 6 bina (yeşil zemin) | harita (`bg-map`) |
| 2 | sayfa-bina-2.png | 5 bina (pembe zemin) | harita |
| 3 | sayfa-karakter-1.png | 6 hayvan dost, gülümseyen | Pamuk |
| 4 | sayfa-karakter-1-joy.png | aynı 6 dost, kahkaha | 3 numaralı resim |
| 5 | sayfa-karakter-2.png | 4 prenses + Pamuk (kahkaha) | Pamuk |
| 6 | sayfa-karakter-2-joy.png | aynı 4 prenses, kahkaha | 5 numaralı resim |
| 7 | sayfa-bambu.png | Bambu, iki hali | Pamuk |
| 8 | sayfa-nesne-1.png | 6 nesne (yeşil zemin) | harita |
| 9 | sayfa-nesne-2.png | 3 nesne (pembe zemin) | harita |
| 10–20 | bg-saray.png … bg-kutuphane.png | 11 mekân arka planı | harita |

**Durum (15 Aralık):** 1–9 arası sayfalar geldi ve oyuna yerleştirildi (11 bina, 12 karakterin iki hali, 9 nesne). **Kalan: 10–20, mekân arka planları.**

**Stil:** Karakterler Pamuk gibi 3D; bina, nesne ve arka planlar harita gibi elle boyanmış stilde.

## Nasıl yapılır

1. Gemini'de yeni bir sohbet açın; resim üretebilen modeli seçin.
2. Her istekte tablodaki "yüklenecek resim"i ekleyip komutu yapıştırın.
3. Sonucu tablodaki adla kaydedin. Beğenmediğinizi aynı sohbette düzelttirin.
4. Hepsi bitince tek bir zip yapıp bana gönderin (parça parça da olur).

**Toplu sayfalarda dikkat:** Figürler birbirine değmemeli, aralarında bol boşluk olmalı, zeminde gölge veya desen olmamalı. Gemini figürlerin altına isim yazarsa "no labels, no text" diye düzelttirin. Figürler komuttaki sırayla (soldan sağa, üstten alta) dizilmeli; ben bu sıraya göre keseceğim.

---

## 1. sayfa-bina-1.png (harita resmini yükleyin)
```
Create a 3:2 landscape image: a sprite sheet of 6 separate fairy-tale buildings for a children's game map, arranged in a neat grid of 3 columns and 2 rows with large empty space between them, nothing touching or overlapping. Order left to right, top to bottom:
1) a pink princess castle with lilac cone towers, small flags and a glowing golden gate;
2) a small cream and pink flower palace covered with roses, pink roofs and a big yellow flower above the door;
3) a small white and lilac palace with blue and purple towers sitting on a fluffy white cloud;
4) a tall slender white stone fairy tower with a purple cone roof, a pink flag and round glowing windows;
5) a sea palace shaped like a big pink scallop shell with turquoise and pearl domes, on a small round pool of blue water;
6) a small elegant library building with cream columns, a light blue roof and a round window with an open book symbol.
Each building whole and centered in its cell, similar size. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel pink, lilac, sky blue, cream and gold, soft lighting. Background: one flat solid pure green color (#00FF00) everywhere, no ground, no shadows, no pattern. No text, no labels, no numbers, no watermark.
```

## 2. sayfa-bina-2.png (harita resmini yükleyin)
```
Create a 3:2 landscape image: a sprite sheet of 5 separate fairy-tale places for a children's game map, arranged with 3 on the top row and 2 on the bottom row, with large empty space between them, nothing touching or overlapping. Order left to right, top to bottom:
1) a small round crystal-clear lake with a white swan, a tiny white gazebo with a lilac dome and cattails at the edge;
2) a small cluster of round green trees and pine trees with two red-and-white spotted mushroom houses;
3) a white arched rose arbor covered in pink and white roses with round trimmed green hedges on both sides;
4) a cozy cottage with cream walls, a red-orange roof, a chimney and flower boxes;
5) a big round leafy tree with a wooden treehouse with a pink roof and a rope ladder.
Each one whole and centered in its cell, similar size. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF) everywhere, no ground, no shadows, no pattern. No text, no labels, no numbers, no watermark.
```

## 3. sayfa-karakter-1.png (Pamuk resmini yükleyin)
```
Create a 3:2 landscape image: a character sheet of 6 separate cute animal girl characters in exactly the same 3D animation style, fur detail, lighting, proportions and pose as the attached bunny image. Grid of 3 columns and 2 rows with large empty space between them, nothing touching. Each character: full body, front view, standing upright, arms slightly open, big head, gentle happy smile, wearing a puffy princess dress with a bow; all the same height, feet on the same level in each row. Order left to right, top to bottom:
1) Minnos: a fluffy white kitten with pink inner ears, green eyes and a long white tail, light blue dress;
2) Bal: a honey-brown teddy bear with round ears and a cream muzzle, soft yellow dress;
3) Isilti: a white baby unicorn standing on two legs, golden spiral horn, pastel rainbow mane and tail, purple eyes, lilac dress;
4) Findik: an orange baby fox with white cheeks and a fluffy orange tail with a white tip, light blue dress;
5) Pofuduk: a baby lamb with a fluffy curly cream-white wool cap, beige face and floppy ears, pink dress;
6) Buzi: a baby penguin with a dark navy head and flippers, white face, small orange beak and feet, coral pink dress.
Modest and age-appropriate, for a 4-year-old girl. Background: one flat solid pure green color (#00FF00) everywhere, no shadows, no pattern. No text, no labels, no names, no watermark.
```

## 4. sayfa-karakter-1-joy.png (3 numaralı resmi yükleyin)
```
Using the attached character sheet, create the same image with the same 6 characters in exactly the same order, positions, sizes, poses and dresses, but every character is laughing with joy: open happy mouth, eyes squeezed happily. Same flat solid pure green background (#00FF00), no shadows. No text, no labels, no watermark.
```

## 5. sayfa-karakter-2.png (Pamuk resmini yükleyin)
```
Create a 3:2 landscape image: a character sheet of 5 separate characters in exactly the same 3D animation style, lighting, proportions and pose as the attached bunny image. 3 on the top row and 2 on the bottom row, with large empty space between them, nothing touching. Each character: full body, front view, standing, arms slightly open, big head, all the same height. Order left to right, top to bottom:
1) Princess Gul, a little girl about 5: long wavy chestnut brown hair, small golden crown with pink and blue jewels, brown eyes, puffy pink ball gown with puffed sleeves and a bow, gentle smile;
2) Fairy princess Lale, a little girl about 5: chin-length lilac purple bob hair, a crown of small colorful flowers, small translucent pastel fairy wings, violet eyes, puffy lilac dress, gentle smile;
3) Sea princess Inci, a little girl about 5: warm brown skin, long wavy black hair, pink seashell tiara with pearls, dark brown eyes, puffy turquoise dress with a pearl belt, gentle smile;
4) Lily, a little English girl about 5: golden blonde pigtails with pink bows, blue eyes, light freckles, light pink dress with a white collar, gentle smile;
5) the attached bunny, identical to the attached image, but laughing with joy: open happy mouth, eyes squeezed happily.
Modest and age-appropriate, for a 4-year-old girl. Background: one flat solid pure green color (#00FF00) everywhere, no shadows, no pattern. No text, no labels, no names, no watermark.
```

## 6. sayfa-karakter-2-joy.png (5 numaralı resmi yükleyin)
```
Using the attached character sheet, create the same image with the first 4 girls in exactly the same order, positions, sizes, poses and dresses, but each girl is laughing with joy: open happy mouth, eyes squeezed happily. Leave the 5th position (the bunny) empty. Same flat solid pure green background (#00FF00), no shadows. No text, no labels, no watermark.
```

## 7. sayfa-bambu.png (Pamuk resmini yükleyin)
```
Create a 3:2 landscape image with 2 copies of the same character side by side with large space between them, in exactly the same 3D animation style, proportions and pose as the attached bunny image: Bambu, a cute baby panda girl with black round ears, black eye patches, black arms, wearing a puffy mint green princess dress with a bow. Full body, front view, standing, arms slightly open. Left: gentle happy smile. Right: laughing with joy, open mouth, eyes squeezed happily. Background: one flat solid pure magenta color (#FF00FF) everywhere, no shadows, no pattern. No text, no labels, no watermark.
```

## 8. sayfa-nesne-1.png (harita resmini yükleyin)
```
Create a 3:2 landscape image: a sprite sheet of 6 separate game objects in a grid of 3 columns and 2 rows with large empty space between them, nothing touching. Order left to right, top to bottom:
1) a shiny red strawberry with green leaves;
2) a tall birthday candle with light blue and white stripes and a small flame;
3) a pastry piping bag with a swirl of pink whipped cream;
4) a small golden princess crown with pink and blue jewels;
5) a pink scallop seashell with a small pearl;
6) an empty woven wicker basket with a handle.
Each object whole and centered in its cell, similar size. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure green color (#00FF00) everywhere, no shadows, no pattern. No text, no labels, no watermark.
```

## 9. sayfa-nesne-2.png (harita resmini yükleyin)
```
Create a 3:2 landscape image: a sprite sheet of 3 separate game objects in one row with large empty space between them, nothing touching. Left to right:
1) a round leafy green tree with a few small pink fruits;
2) a round green bush with a few pink and yellow flowers;
3) a round green lily pad with a small pink water lily flower, seen from slightly above.
Each object whole and centered, similar size. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting. Background: one flat solid pure magenta color (#FF00FF) everywhere, no shadows, no pattern. No text, no labels, no watermark.
```

---

## 10–20. Mekân arka planları (her birine harita resmini yükleyin)

Ortası sade olmalı, çünkü oyun kartları ve karakterler üstüne gelir.

**bg-saray.png**
```
Create a 16:9 landscape image. Inside a pink princess ballroom: tall arched windows with soft light, pink curtains with golden tassels, a crystal chandelier at the top, a shiny pink marble floor, a round pink carpet with a golden border in the lower middle. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-gol.png**
```
Create a 16:9 landscape image. A sunny magical lake: a large calm sparkling blue lake filling the lower part, green shores with cattails, round trees and pine trees, two white swans far in the back, soft hills and fluffy clouds in a blue sky. Keep the center calm and open. No characters, no people, no buildings. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-orman.png**
```
Create a 16:9 landscape image. A friendly sunny forest clearing: soft green grass with small flowers in the front, round leafy trees and pine trees around the edges, a few red-and-white mushrooms, light rays through the leaves, a light blue sky. Keep the center calm and open. No characters, no animals, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-cicek.png**
```
Create a 16:9 landscape image. The flower garden in front of a cream and pink flower palace: the palace in the background center, colorful flower beds of pink, purple, yellow and white flowers in the front, green grass, a light pink sky with fluffy clouds. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-bulut.png**
```
Create a 16:9 landscape image. A dreamy sky world above the clouds: a big soft pastel rainbow across the sky, fluffy white clouds at the bottom like a floor, a small lilac cloud palace far in the background, tiny twinkling stars, a sky from light blue to soft pink. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-peri.png**
```
Create a 16:9 landscape image. Inside a round magical fairy tower music room: curved lilac stone walls, tall arched windows showing a twilight sky with stars, floating golden music notes and soft glowing lights, plants and flowers along the walls, a smooth wooden floor. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-lily.png**
```
Create a 16:9 landscape image. A charming English garden: a green lawn in the front, round trimmed hedges, a white rose arbor, pink and white roses, a little white garden bench and a small table with a teapot at the side, a sunny blue sky. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-deniz.png**
```
Create a 16:9 landscape image. An underwater sea palace world: soft turquoise water with light rays from above, a pearl-white and turquoise shell palace far in the background, pink and coral seaweed and corals at the sides, a sandy floor with a few shells and pearls, small bubbles rising. Keep the center calm and open. No characters, no fish in the center, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-cayir.png**
```
Create a 16:9 landscape image. A sunny countryside meadow: a cozy cottage with a red-orange roof on the left side, a wooden fence, a little vegetable garden, flowers, green rolling hills and a blue sky with clouds; the middle and right are open grass. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-agac.png**
```
Create a 16:9 landscape image. Inside a cozy wooden treehouse room: honey-colored wooden plank walls, a big round window on the right showing blue sky and leaves, colorful bunting flags across the top, a pink round rug on the wooden floor, a few toys on a shelf at the side. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no logos, no buttons, no frame, no watermark.
```

**bg-kutuphane.png**
```
Create a 16:9 landscape image. Inside a magical palace library: tall cream and light blue bookshelves with colorful book spines (no readable letters), a tall arched window with soft light, a cozy pink reading armchair at the side, floating sparkles, a soft carpet on the floor. Keep the center calm and open. No characters, no people. Soft hand-painted 2D storybook illustration style matching the attached map image, pastel colors, soft lighting, gentle sparkles. No text, no letters, no readable writing, no logos, no buttons, no frame, no watermark.
```

---

## Bilinen sınırlar

- Güzellik Salonu ve Giyinme Odası'nda karakterler çizim olarak kalır (oje, toka, elbise katmanları çizim üzerine kurulu). Taç gibi baş süsleri her ekranda resmin üstüne çizilir.
- Balon, balık, çan ve şekiller farklı renklere boyanabilmesi için çizim olarak kalır.
