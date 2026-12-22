# İlk Ayımız — Aşkım ❤️

Romantik, bordo-pembe ve yıldızlı bir ilk ay hediyesi web sitesi.

## Dosyalar
- `index.html` — sayfa içeriği
- `style.css` — tasarım ve mobil uyumluluk
- `script.js` — mektup, sürpriz, müzik, galeri ve geri sayım
- `assets/photos/` — fotoğraflarınız
- `assets/music.mp3` — kullanmak istediğin müzik dosyası

## Kişiselleştirme
`script.js` dosyasının en üstündeki `CONFIG` alanını düzenle:

```js
const CONFIG = {
  meetingDate: "2027-01-05T12:00:00",
  galleryPhotos: ["01-yanyana.webp", "02-gulusun.webp", "03-biz-ve-minikler.webp", "04-okey-masasi.webp", "05-okey-selfie.webp", "06-aile-kare.webp", "07-kalp-pozu.webp"],
  surpriseMessage: ""
};
```

- `meetingDate`: Kendi buluşma tarihinizi yaz. Tarih belli değilse boş bırak.
- `galleryPhotos`: Fotoğrafların dosya adlarını yaz. Dosyaları `assets/photos/` klasörüne koy.
- `surpriseMessage`: İstersen sürpriz bölümündeki ilk mesajı kendi cümlenle değiştir.

Mektubun metnini `index.html` içinde `letter-content` sınıfını bulup değiştirebilirsin. Hikâye kartları da aynı dosyada `timeline-card` bölümlerindedir.

## Bilgisayarda açma
`index.html` dosyasına çift tıklayarak tarayıcıda açabilirsin. Daha sağlıklı test için VS Code'da Live Server eklentisini kullan.

## GitHub Pages ile yayınlama
1. ZIP'i çıkar.
2. Proje içindeki dosyaları bir GitHub deposunun ana dizinine yükle.
3. GitHub deposunda **Settings → Pages** bölümünü aç.
4. **Deploy from a branch** seç, `main` ve `/(root)` seçimini yapıp kaydet.
5. Birkaç dakika sonra GitHub Pages adresin oluşur.

## Küçük notlar
- Müzik dosyasını `assets/music.mp3` adıyla ekle. Tarayıcılar otomatik müziği engelleyebildiği için müzik, kullanıcı butona bastığında başlar.
- Fotoğraflarını ve müziğini paylaşma izniniz olan dosyalardan seç.
- Google Fonts bağlantısı çevrimiçi font kullanır; internet yoksa sistem serif yazı tiplerine döner.


## Yeni dokunuşlar
- Sinematik hero alanı, yüzen polaroid ve mini bölüm navigasyonu.
- Üç özel an kartı ve tıklanınca ekranda yükselen kalp animasyonu.
- Mobil uyumlu, daha katmanlı ve dokulu görsel tasarım.

## Daha etkileşimli yeni sürüm
- Siteye özel tam ekran açılış deneyimi; ziyaretçi butona dokunarak sizin evreninize girer.
- Tıklanabilir yıldız haritası: her yıldız ayrı bir kişisel mesaj gösterir.
- 5 Ocak 2027'den geliyormuş gibi tasarlanmış gelecek mektubu.
- Tüm yeni alanlar HTML/CSS/JS ile çalışır; ek kütüphane gerekmez.


## Eklenen içerikler
- Gönderdiğin 7 fotoğraf galeriye eklendi. Fotoğrafa dokununca büyük görünüm açılır.
- Şiirin için ayrı, bordo-pembe tasarımlı bir bölüm eklendi.
