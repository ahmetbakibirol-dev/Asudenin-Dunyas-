# Asude'nin Dünyası

4 yaşındaki Asude için pembe prenses temalı, eğitici ve tamamen çevrimdışı bir oyun.
HTML olarak yazıldı, Capacitor ile Android uygulamasına (APK) çevrilir.

Reklam, uygulama içi satın alma, hesap ve veri toplama yoktur. Oyun hiçbir ağ bağlantısı kurmaz; tüm ilerleme cihazda saklanır.

## Oyunda neler var

**Karakterler:** 8 hayvan dostu (Pamuk, Minnoş, Bal, Işıltı, Bambu, Fındık, Pofuduk, Buzi) ve 3 prenses (Gül, Lale, İnci). Asude birini yol arkadaşı seçer; Giyinme Odası'ndan değiştirebilir. İngilizce konuşan Lily de İngiliz Bahçesi'nde yaşar.

**Dünya haritası:** 11 mekân. Beşi baştan açık, diğerleri yıldız topladıkça açılır (ebeveyn hepsini açabilir).

| Mekân | Oyunlar | Ne öğretir |
|---|---|---|
| Pembe Saray | Giyinme Odası, Balo Balonları, Prenses Diyor Ki, Dans Sırası, Güzellik ve Saç Salonu | renk, sayma, örüntü, dikkat, sırayı hatırlama |
| Kristal Göl | Balık Tutma, Nilüfer Atlama | sayma, rakamlar, toplamaya giriş |
| Fısıltı Ormanı | Mantar Toplama, Saklambaç | sınıflama, büyük-küçük, farklı olanı bulma, gözlem |
| Çiçek Sarayı | Pasta Mutfağı | dinleme, sayma, sıralı yönerge |
| Bulut Sarayı | Noktaları Birleştir, Boyama, Çizgi Çalışması, Şekiller | rakam sırası, el becerisi, şekiller, konum (altı-üstü) |
| Peri Kulesi | Müzik Kulesi | melodi hafızası, ince-kalın ses, enstrümanlar |
| İngiliz Bahçesi | Lily ile İngilizce | renkler, sayılar, hayvanlar, duygular (İngilizce) |
| Deniz Sarayı | Hafıza Kartları | görsel hafıza |
| Çayır Evi | Sağlıklı Tabak, Günlük Rutin, Duygular | yiyecekler, öz bakım sırası, duyguları tanıma ve empati |
| Ağaç Ev | Yapboz, Gölge Bulma | parça-bütün, görsel eşleştirme |
| Saray Kütüphanesi | Harfler | harf tanıma, ilk ses, kendi adını yazma |

**Her oyunda:**
- 5 zorluk seviyesi; üst üste iki hatasız turda seviye yükselir, zorlanınca düşer.
- İkinci yanlışta nazik ipucu; ceza yok.
- Turu bitirince yıldız; yıldızlarla Giyinme Odası'ndan taç, elbise, kanat, ayakkabı ve takılar alınır, fotoğraf albümüne çekilir.
- Bilgisayar sesiyle Türkçe yönergeler; ebeveyn açarsa İngilizce kelime eşleri.

**Günün Macerası:** Her gün üç adımlı küçük bir görev (ör. "Prenses Gül'ün doğum günü": pasta yap, balonları hazırla, dans et). Tamamlanınca bonus yıldız.

**Ebeveyn bölümü** (dişli simgesi, çarpma sorusuyla açılır):
- günlük süre sınırı, 15 dakikada bir göz molası, süre dolunca dinlenme ekranı
- haftalık süre grafiği, zorlandığı konular, karıştırdıkları (ör. "6 yerine 9"), duyduğu İngilizce kelimeler, oyun oyun doğru/yanlış tablosu
- her oyunun seviyesi, İngilizce düzeyi, ses, müzik, yavaş konuşma
- karakter isimlerini değiştirme, mekân kilitleri, yedekleme ve geri yükleme

## Nasıl denenir

`www/index.html` dosyasını Chrome ile açın. Tablette en iyi yatay tutularak oynanır.

Sesli yönergeler için cihazda Türkçe metin okuma sesi yüklü olmalıdır. Ebeveyn bölümündeki "Sesi dene" düğmesi bunu kontrol eder. İngilizce kelimeler için İngilizce ses de gerekir.

## APK nasıl alınır

### GitHub ile (bilgisayara bir şey kurmadan)

1. Depo GitHub'a gönderildiğinde **Actions** sekmesindeki **Android APK** işi kendiliğinden çalışır (elle başlatmak için **Run workflow**).
2. İş bitince sayfanın altındaki **asude-dunyasi-apk** dosyasını indirin, zip'ten `asude-dunyasi.apk` çıkar.
3. APK'yı tablete kopyalayın ve açın. Android "bilinmeyen kaynaklardan yükleme" izni ister; bu izni yalnızca dosya yöneticisine verin.

### Kendi bilgisayarınızda

Node.js 22, Java 21 ve Android Studio gerekir.

```bash
npm install
```

```bash
npx cap add android
```

```bash
bash scripts/android-setup.sh
```

```bash
npx cap sync android
```

```bash
npx cap open android
```

Android Studio'da **Build > Build APK(s)** seçin. Oyun dosyalarını değiştirdikten sonra yalnızca `npx cap sync android` yeterlidir.

`scripts/android-setup.sh` simgeleri, pembe açılış ekranını ve yatay ekranı ayarlar. `NO_INTERNET=1` ile çalıştırılırsa Android internet iznini de kaldırır. Oyun hiçbir bağlantı kurmadığı için bu güvenlidir, ama bazı WebView sürümlerinde sayfa açılmazsa bu seçeneği kullanmayın.

### Tablette önerilen ayarlar

- **Uygulama sabitleme** (Ayarlar > Şifreler ve güvenlik > Gizlilik > Uygulama sabitleme): Asude yanlışlıkla oyundan çıkamaz.
- Ayarlar > Ek ayarlar > Diller ve giriş > Metin okuma çıkışı: Google'ın konuşma motoru, Türkçe ve İngilizce ses verileri indirilmiş olmalı.

## Klasörler

```
www/
  index.html
  css/style.css
  js/
    store.js       kayıt, ayarlar, istatistik
    speech.js      sesli yönergeler (tarayıcı veya Capacitor TextToSpeech)
    sfx.js         ses efektleri ve müzik (dosyasız, anlık üretilir)
    ui.js          ortak yardımcılar, sürükle-bırak, Türkçe ekler
    art.js         karakterler ve giysiler (katmanlı SVG)
    items.js       oyun nesneleri (balon, balık, pasta, şekiller...)
    scenes.js      mekân arka planları ve harita binaları
    game.js        ortak oyun motoru, ödül, Günün Macerası
    place.js       dünya haritası ve mekân ekranları
    select.js      yol arkadaşı seçimi
    wardrobe.js    Giyinme Odası ve albüm
    salon.js       Güzellik ve Saç Salonu
    games/         diğer bütün oyunlar (mekân başına bir dosya)
    parent.js      ebeveyn bölümü ve rapor
    app.js         akış, süre sınırı, mola, Android geri tuşu
resources/         uygulama simgesi
scripts/           Android ayar betiği
.github/workflows/ APK üreten GitHub işi
```
