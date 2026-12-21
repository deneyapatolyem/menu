/* NFC kart menüsü — YALNIZ bu dosyayı düzenleyerek link ekle / çıkar / sırala.
   Kartın içindeki adres hiç değişmez; bu dosya güncellenip yeniden yayınlanır.

   Alanlar:
     baslik   : görünen ad (kısa)
     aciklama : bir satır
     url      : tam adres. Boş ("") bırakılırsa satır "Yakında" diye soluk görünür.
     ikon     : video | portal | kod | kit | takim | okul | instagram | hepsi
     one      : true ise büyük kart olarak üstte durur (en çok 2 tane)
*/
window.NFC_MENU = {
  okul: 'Şehit Hasan Çoban Mesleki ve Teknik Anadolu Lisesi',
  sinif: 'Teknofest Sınıfı',
  logo: 'logo.png',
  baslik: 'Deneyap Atölyem',
  altBaslik: 'Kart, kablo ve bir fikirle başlayan robotik eğitim projemiz.',
  linkler: [
    { baslik: 'Tanıtım videosu', aciklama: 'Deneyap Atölyem’i 2 dakikada izle', url: 'video/deneyap-atolyem-tanitim.mp4', ikon: 'video', one: true },
    { baslik: 'Web sitemiz', aciklama: 'Dersleri aç, devreyi ekranda kur', url: 'https://deneyapatolyem.github.io/portal.html', ikon: 'portal', one: true },
    { baslik: 'Diğer projelerimiz', aciklama: 'Okulumuzun projeleri tek videoda', url: 'video/okulumuzun-projeleri.mp4', ikon: 'hepsi' },
    { baslik: 'Okulun Instagram hesabı', aciklama: '@shcmtal', url: 'https://www.instagram.com/shcmtal/', ikon: 'instagram' },
    { baslik: 'Kodlar ve kurulum', aciklama: 'Projenin GitHub sayfası', url: 'https://github.com/deneyapatolyem/deneyapatolyem.github.io', ikon: 'kod' }
  ]
};
