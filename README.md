# Cüzdan Defteri · Kişisel Harcama Takibi

React ve Vite ile geliştirilmiş, verileri tarayıcının **LocalStorage**'ında saklayan kişisel harcama takip uygulaması.
Software Persona Yapay Zeka 32. Dönem, *Web Geliştirme; Yapay Zeka* eğitimi proje envanteri.

![Ekran görüntüsü](screenshot.png)

## Özellikler
- Harcama ekleme: açıklama, tutar, tarih ve kategori (renkli kategori çipleri), basit form doğrulama
- Renkli kategori rozetleriyle harcama listesi, kategoriye göre filtreleme, silme
- Ay seçimi: seçilen ayın toplamı, harcama sayısı ve en büyük harcaması
- Aylık bütçe kartı: kalan tutar ve ilerleme çubuğu (%85'i geçince kırmızıya döner)
- Kategori dağılımı çubuk grafiği
- Tüm veriler ve bütçe LocalStorage'da kalıcı; sayfa yenilense de kaybolmaz
- Mobil uyumlu (responsive) tasarım

## Kullanılan teknolojiler
- React 19 (fonksiyonel bileşenler, `useState`, `useMemo`, özel `useLocalStorage` hook'u)
- Vite (geliştirme sunucusu ve build)
- Saf CSS (CSS değişkenleri, Grid, Flexbox, media query)
- Yayın: GitHub Pages (`docs/` klasöründeki build çıktısı)

## Kurulum
```bash
git clone <bu depo>
cd harcama-takip
npm install
npm run dev      # http://localhost:5173
npm run build    # üretim çıktısı docs/ klasörüne
```

## Proje yapısı
```
src/
  App.jsx              ana bileşen: özet kartları, form, liste, dağılım
  categories.js        kategori renkleri/ikonları ve örnek veri
  useLocalStorage.js   durumu LocalStorage'a yazan hook
  index.css            tüm stiller
docs/                  build çıktısı (GitHub Pages buradan yayınlanır)
```

## Yapay zekanın kullanımı
Geliştirme sürecinde yapay zeka asistanı (Claude) şu aşamalarda kullanıldı:
1. **Planlama:** uygulamanın ekranları (özet kartları, form, liste, dağılım) ve veri modeli (`id, aciklama, tutar, kategori, tarih`) birlikte çıkarıldı.
2. **Bileşen üretimi:** form, liste ve kategori dağılımı bileşenlerinin ilk taslakları istemlerle üretildi. Örnek istem: *"React ile harcama ekleme formu ve altında harcama tablosu tasarla. Kategorilere renkli rozetler ver, üstte toplam tutarı gösteren bir özet kartı olsun."*
3. **LocalStorage hook'u:** veriyi kalıcı tutan `useLocalStorage` hook'u ve depolama kapalıyken hata vermemesi için try/catch kullanımı.
4. **Hata ayıklama:** tarihlerin UTC yüzünden bir gün kayması sorunu yerel saat dilimine göre düzeltildi.
5. **Stil önerileri:** renk paleti, kart tasarımı ve mobil görünüm için CSS önerileri alındı.

Üretilen kod tek tek okunup test edildi, Türkçe değişken adlarıyla düzenlendi.

---
İbrahim Efe Boz · Aralık 2026
