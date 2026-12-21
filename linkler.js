/* NFC kart menüsü — YALNIZ bu dosyayı düzenleyerek link ekle / çıkar / sırala.
   Kartın içindeki adres hiç değişmez; bu dosya güncellenip yeniden yayınlanır.

   Alanlar:
     baslik   : görünen ad (kısa)
     aciklama : bir satır
     url      : tam adres. Boş ("") bırakılırsa satır "Yakında" diye soluk görünür.
                .mp4 ile biterse video menünün içinde açılır.
     ikon     : video | portal | kod | kit | takim | okul | instagram | hepsi
     renk     : kirmizi | mavi | yesil | pembe | koyu
     gorsel   : isteğe bağlı küçük resim (gorsel/ klasöründen)
     one      : true ise resimli büyük kart olur (gorsel de gerekir)
*/
window.NFC_MENU = {
  okul: 'Şehit Hasan Çoban Mesleki ve Teknik Anadolu Lisesi',
  sinif: 'Teknofest Sınıfı',
  logo: 'logo.png',
  baslik: 'Deneyap Atölyem',
  altBaslik: 'Kart, kablo ve bir fikirle başlayan robotik eğitim projemiz.',
  // Başlığın altında sırayla değişen yazılar: "Kendi ellerinle ..."
  sabitYazi: 'Kendi ellerinle',
  donenYazilar: ['ışık yak', 'motor döndür', 'araba sür', 'kod yaz'],
  linkler: [
    { baslik: 'Tanıtım videosu', aciklama: 'Deneyap Atölyem’i 2 dakikada izle', url: 'video/deneyap-atolyem-tanitim.mp4', ikon: 'video', renk: 'kirmizi', gorsel: 'gorsel/tanitim.webp', one: true },
    { baslik: 'Web sitemiz', aciklama: 'Dersleri aç, devreyi ekranda kur', url: 'https://deneyapatolyem.github.io/portal.html', ikon: 'portal', renk: 'mavi' },
    { baslik: 'Diğer projelerimiz', aciklama: 'Kendi kendine giden araba', url: 'video/okulumuzun-projeleri.mp4', ikon: 'hepsi', renk: 'yesil', gorsel: 'gorsel/projeler.webp' },
    { baslik: 'Okulun Instagram hesabı', aciklama: '@shcmtal hesabını takip et', url: 'https://www.instagram.com/shcmtal/', ikon: 'instagram', renk: 'pembe' },
    { baslik: 'Kodlar ve kurulum', aciklama: 'Kodlarımız açık, sen de incele', url: 'https://github.com/deneyapatolyem/deneyapatolyem.github.io', ikon: 'kod', renk: 'koyu' }
  ]
};
