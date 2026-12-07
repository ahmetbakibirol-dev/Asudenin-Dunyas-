#!/usr/bin/env bash
# Capacitor'un oluşturduğu android/ projesini Asude'nin Dünyası için ayarlar:
# simgeler, pembe açılış ekranı, yatay ekran ve uyku modunu kapatma.
set -euo pipefail
cd "$(dirname "$0")/.."
RES=android/app/src/main/res
MAN=android/app/src/main/AndroidManifest.xml

# Uygulama simgeleri
cp -r resources/android/. "$RES/"
sed -i 's/#FFFFFF/#FFD6EA/' "$RES/values/ic_launcher_background.xml"

# Açılış ekranı: pembe zemin ve ortada saray
if grep -q '@drawable/splash' "$RES/values/styles.xml"; then
  sed -i 's#<item name="android:background">@drawable/splash</item>#<item name="windowSplashScreenBackground">\#FFD6EA</item>\n        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>#' "$RES/values/styles.xml"
fi

# Tablette yatay kullanım
if ! grep -q 'screenOrientation' "$MAN"; then
  sed -i 's/android:configChanges=/android:screenOrientation="sensorLandscape"\n            android:configChanges=/' "$MAN"
fi
# İsteğe bağlı: INTERNET iznini tamamen kaldır (NO_INTERNET=1 bash scripts/android-setup.sh).
# Oyun zaten hiçbir bağlantı kurmaz (sayfa güvenlik kuralı tüm ağ isteklerini engeller);
# izin, bazı Android WebView sürümlerinde sayfanın açılabilmesi için varsayılan olarak bırakılır.
if [ "${NO_INTERNET:-0}" = "1" ]; then
  sed -i '/android.permission.INTERNET/d' "$MAN"
fi
echo "android/ hazır."
