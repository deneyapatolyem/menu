/* NFC kart menüsü — YALNIZ bu dosyayı düzenleyerek link ekle / çıkar / sırala.
   Kartın içindeki adres hiç değişmez; bu dosya güncellenip yeniden yayınlanır.

   Alanlar:
     baslik   : görünen ad (kısa)
     aciklama : bir satır
     url      : tam adres. Boş ("") bırakılırsa bant "Yakında" diye görünür, tıklanmaz.
                .mp4 ile biterse video menünün içinde açılır.
     dugme    : düğmenin üstündeki kısa söz (yazılmazsa video için "İzle", ötekiler için "Aç")
     nesne    : banttaki 3B parça: led | kart | disli | kabin | kumanda | okul (okulun logosu)
     renk     : gece | mavi | acikmavi | kirmizi | turuncu | sari (sitenin renkleri)
     kapak    : (yalnız video) oynatıcı açılırken görünen resim
*/
window.NFC_MENU = {
  okul: 'Şehit Hasan Çoban Mesleki ve Teknik Anadolu Lisesi',
  sinif: 'Teknofest Sınıfı',
  logo: 'logo.png',
  baslik: 'Deneyap Atölyem',
  altBaslik: 'Kart, kablo ve bir fikirle başlayan robotik eğitim projemiz.',
  linkler: [
    { baslik: 'Tanıtım videosu', aciklama: 'Projemizi 80 saniyede izle', url: 'video/deneyap-atolyem-tanitim-v5b.mp4', nesne: 'led', renk: 'gece', kapak: 'gorsel/tanitim-v5b.webp' },
    { baslik: 'Web sitemiz', aciklama: 'Dersleri aç, devreyi ekranda kur', url: 'https://deneyapatolyem.github.io/portal.html', dugme: 'Siteyi aç', nesne: 'kart', renk: 'mavi' },
    { baslik: 'Diğer projelerimiz', aciklama: 'Askıda İyilik ve otonom araç', url: 'video/okulumuzun-projeleri-2.mp4', nesne: 'disli', renk: 'acikmavi', kapak: 'gorsel/projeler.webp' },
    { baslik: 'Okulun Instagram’ı', aciklama: '@shcmtal hesabını takip et', url: 'https://www.instagram.com/shcmtal/', dugme: 'Takip et', nesne: 'okul', renk: 'kirmizi' },
    { baslik: 'Kodlar ve kurulum', aciklama: 'Kodlarımız açık, sen de incele', url: 'https://github.com/deneyapatolyem/deneyapatolyem.github.io', dugme: 'İncele', nesne: 'kumanda', renk: 'sari' }
  ]
};
