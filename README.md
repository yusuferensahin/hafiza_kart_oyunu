# Kartlı Hafıza Oyunu

Harici kütüphane veya framework kullanılmadan, saf **HTML5**, **CSS3** ve **JavaScript (ES6+)** ile geliştirilmiş tarayıcı tabanlı kart eşleştirme oyunu.

## Ekran Görüntüleri

| Oyun İçi Görünüm | Oyun Sonu Görünümü |
| :---: | :---: |
| ![Oyun içi görünüm](screenshots/oyun-ekrani.png) | ![Oyun sonu görünümü](screenshots/oyun-sonu.png) |

## Özellikler

- **4×4 Oyun Tahtası (8 Çift / 16 Kart):** 8 farklı emoji simgesi her oyunda Fisher-Yates algoritması ile rastgele karıştırılarak tahtaya yerleştirilir.
- **3B Kart Çevirme Animasyonu:** CSS3 `perspective`, `rotateY(180deg)` ve `preserve-3d` özellikleri ile 0,35 saniyelik kart çevirme efekti; eşleşen kartlarda yeşil tonlu görsel geri bildirim.
- **Anlık İstatistik Takibi:**
  - **Hamle Sayacı:** Her iki kart açımında otomatik olarak artar.
  - **Süre Sayacı:** İlk karta tıklandığında başlar, tüm çiftler eşleştiğinde durur.
  - **Oyun Sonu Mesajı:** Tamamlandığında toplam hamle ve süre bilgisini gösteren tebrik mesajı.
- **Hatalı Tıklama Koruması:** Eşleşme kontrolü sürerken tahta kilitlenir ve aynı karta çift tıklama engellenir.
- **Yeniden Başlatma:** Tek tıkla kartları yeniden karıştırır, sayaçları ve oyun durumunu sıfırlar.
- **Duyarlı (Responsive) Tasarım:** `clamp()` ve `@media` sorguları ile 575px ve altındaki mobil ekranlara uyumlu arayüz.
- **Erişilebilirlik:** Klavye ile gezinme için `<button>` tabanlı kart yapısı ve ekran okuyucular için `aria-label` nitelikleri.

## Kullanılan Teknolojiler

- **HTML5:** Semantik sayfa düzeni ve ARIA erişilebilirlik nitelikleri.
- **CSS3:** CSS Grid, Flexbox, 3B dönüşümler (`transform`, `backface-visibility`), gradyan arka plan ve responsive medya sorguları.
- **JavaScript (ES6+):** Dinamik DOM manipülasyonu, `dataset` ile kart eşleştirme, Fisher-Yates karıştırma algoritması ve `setInterval` tabanlı süre yönetimi.

## Proje Yapısı

```text
hafiza_kart_oyunu/
├── index.html                        # Sayfa iskeleti, istatistik paneli ve oyun alanı
├── style.css                         # Yerleşim, tema renkleri, 3B kart animasyonları ve mobil stiller
├── script.js                         # Kart karıştırma, eşleştirme mantığı, sayaçlar ve oyun kontrolü
├── screenshots/                      # Oyun içi ve oyun sonu ekran görüntüleri
└── Rapor_Kartli_Hafiza_Oyunu.docx    # Proje raporu
```

## Kurulum ve Çalıştırma

Herhangi bir paket kurulumu veya derleme adımı gerektirmez:

1. Depoyu bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone https://github.com/yusuferensahin/hafiza_kart_oyunu.git
   ```
2. `index.html` dosyasını doğrudan bir web tarayıcısında açın.

## Nasıl Oynanır?

1. Kapalı kartlardan ikisine tıklayarak emojileri görün.
2. Kartlar eşleşirse açık ve sabit kalır; eşleşmezse 1 saniye sonra otomatik olarak kapanır.
3. Tüm 8 çifti en az hamle ve en kısa sürede eşleştirerek oyunu tamamlayın.
