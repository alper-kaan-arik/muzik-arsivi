# CEN227 Internet Programming - Ara Sınav Projesi (Müzik Arşivi)

## Grup Üyeleri
- **Alper Kaan Arık** — 2024555008
- **Muhammed Erdoğan Tekin** — 2024555084

## Proje Hakkında
Bu proje, CEN227 Internet Programming dersi ara sınav ödevi kapsamında HTML, CSS ve JavaScript kullanılarak geliştirilmiş birbirine bağlı dört sayfadan oluşan bir **Müzik Arşivi** web sitesidir.

## Sayfa Yapısı
- **Liste Sayfası (`index.html`):** Arşivdeki tüm albümleri kart düzeninde listeler ve albüm veya sanatçı adına göre anlık arama yapılmasını sağlar.
- **Detay Sayfası (`album.html`):** URL parametresi (`?id=`) ile seçilen albümün bilgilerini, toplam süresini ve şarkı listesini gösterir; gömülü YouTube oynatıcı üzerinden şarkıları dinleme imkânı sunar.
- **Form Sayfası (`oner.html`):** Kullanıcıdan yeni albüm önerisi alır. Detay sayfasından taşınan benzer albüm bilgisini (`?benzer=`) gösterir ve tüm alanları JavaScript ile doğrular.
- **Tablo Sayfası (`sarkilar.html`):** Tüm albümlerdeki şarkıları tek bir tabloda sunar, albüme göre filtreleme yapar ve toplam şarkı sayısı ile süresini hesaplar.

## Proje Dosyaları
- `index.html`, `album.html`, `oner.html`, `sarkilar.html` — Sayfa yapıları
- `style.css` — Tasarım ve yerleşim stilleri
- `data.js` — Albüm ve şarkı verileri
- `script.js` — Dinamik içerik oluşturma, sayfalar arası veri taşıma ve form doğrulama
