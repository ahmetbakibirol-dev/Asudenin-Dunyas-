# Asude'nin Dünyası

4 yaşındaki Asude için pembe prenses temalı, eğitici ve tamamen çevrimdışı bir oyun.
Önce HTML olarak geliştirilir, sonra Capacitor ile Android uygulamasına (APK) çevrilir.

İnternet izni, reklam, uygulama içi satın alma ve veri toplama yoktur. Tüm ilerleme cihazda saklanır.

## Şu an oyunda olanlar (1. aşama, ilk parça)

- Açılış ekranı ve karakter seçimi: Pamuk, Işıltı, Prenses Gül
- Dünya haritası: 11 mekân; Pembe Saray, Bulut Sarayı, Fısıltı Ormanı, Çiçek Sarayı ve Kristal Göl baştan açık, diğerleri yıldızlarla açılır
- Pembe Saray: Giyinme Odası ve Dans Salonu (yakında), Güzellik ve Saç Salonu
- Güzellik ve Saç Salonu, 5 seviye:
  1. Oje rengi
  2. Oje ve tokalar (sayma)
  3. Siparişi akılda tutma
  4. Saç örgüsü örüntüsü
  5. Oje, tokalar ve yüz boyası (akılda tutma)
- Uyarlanabilir zorluk, yıldızlar, ipuçları, İngilizce kelime eşleri
- Ebeveyn bölümü (çarpma sorusuyla): günlük süre sınırı, isimler, zorluk, İngilizce, ses, mekân kilitleri, ilerleme, yedekleme
- 15 dakikada bir göz molası, süre dolunca dinlenme ekranı ve evde yapılacak küçük görev

## Nasıl denenir

`www/index.html` dosyasını Chrome ile açın. Tablette en iyi yatay tutularak oynanır.

Sesli yönergeler için cihazda Türkçe metin okuma sesi yüklü olmalıdır. Ebeveyn bölümündeki "Sesi dene" düğmesi bunu kontrol eder.

## Klasörler

```
www/
  index.html
  css/style.css
  js/
    store.js    kayıt ve ayarlar
    speech.js   sesli yönergeler (tarayıcı veya Capacitor TextToSpeech)
    sfx.js      ses efektleri
    ui.js       ortak yardımcılar
    art.js      karakter ve simge çizimleri (katmanlı SVG)
    select.js   karakter seçimi
    map.js      dünya haritası
    palace.js   Pembe Saray
    salon.js    Güzellik ve Saç Salonu
    parent.js   ebeveyn bölümü
    app.js      akış, süre sınırı, mola
```

## APK (4. aşama)

`www/` klasörü Capacitor ile Android uygulamasına sarılacak. Android uygulamasında sesli yönergeler için `@capacitor-community/text-to-speech` eklentisi kullanılacak; kod bu eklentiyi otomatik olarak algılıyor.
