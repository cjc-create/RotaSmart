# RotaSmart

RotaSmart, seyahat, yaşam ve ticaret ihtiyaçlarını tek bir dijital platformda birleştiren web tabanlı bir ekosistemdir. Gezginler, öğrenciler, çalışanlar, yerel tüccarlar ve hizmet sağlayıcılar konaklama, ulaşım, turizm, yeme-içme, iş fırsatları ve eğitim hizmetlerine tek noktadan ulaşabilir.

Platform; kullanıcı, satıcı ve yönetici rolleri, hizmet ilanları, rezervasyonlar, güvenli ödeme, faturalar, değerlendirmeler, mesajlaşma, bildirimler, şikayet yönetimi ve yapay zekâ destekli yardım içerir.

## İçindekiler

- [Proje Özeti](#proje-özeti)
- [Problem ve Önemi](#problem-ve-önemi)
- [Hedefler ve Kullanıcı Grupları](#hedefler-ve-kullanıcı-grupları)
- [Ana Özellikler](#ana-özellikler)
- [Analiz ve Tasarım](#analiz-ve-tasarım)
- [Teknolojiler](#teknolojiler)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [API Modülleri](#api-modülleri)
- [Güvenlik](#güvenlik)
- [Sonuç, Gelecek Geliştirmeler ve Kaynaklar](#sonuç-gelecek-geliştirmeler-ve-kaynaklar)

## Proje Özeti

RotaSmart, farklı şehirlerde veya ülkelerde ihtiyaç duyulan hizmetleri bulmayı, karşılaştırmayı, rezervasyon yapmayı ve satın alma sürecini yönetmeyi amaçlar.

Platform altı ana hizmet alanı sunar:

- Konaklama ve barınma
- Ulaşım ve transfer
- Turizm ve etkinlikler
- Yeme ve içme
- İş ve kariyer fırsatları
- Eğitim ve danışmanlık

Kullanıcılar hizmet seçebilir, rezervasyon oluşturabilir, ödeme yapabilir, faturayı görüntüleyebilir ve deneyimini puanlayabilir. Satıcılar ilanlarını yayınlayabilir, rezervasyonları yönetebilir ve gelirlerini takip edebilir. Yöneticiler kullanıcıları, doğrulama taleplerini, şikayetleri, rezervasyonları ve platform ayarlarını denetleyebilir.

## Problem ve Önemi

Seyahat ve şehir değişikliği süreçlerinde konaklama, ulaşım, eğitim, iş ve ticari hizmetler çoğunlukla farklı platformlarda dağılmış durumdadır. Bu durum kullanıcılar için zaman kaybına, satıcılar için ise müşteri bulmada zorluğa neden olur.

RotaSmart bu problemi tek bir ekosistemde çözmeyi hedefler:

- Kullanıcılar için güvenilir ve karşılaştırılabilir hizmet seçenekleri sunmak
- Gerçek rezervasyonlara bağlı değerlendirme sistemi oluşturmak
- Satıcılar için dijital mağaza ve rezervasyon yönetimi sağlamak
- Escrow mantığıyla ödeme sürecini iki taraf için güvenli hale getirmek
- Birden fazla dil ve ülkeye uyarlanabilir yapıyı desteklemek
- Şikayet, anlaşmazlık ve doğrulama süreçlerini merkezi olarak yönetmek

## Hedefler ve Kullanıcı Grupları

### Kullanıcı Grupları

| Kullanıcı | Amacı |
|---|---|
| Gezgin ve yerleşik kullanıcılar | Konaklama, ulaşım ve yerel hizmetleri bulmak |
| Öğrenciler | Barınma, eğitim ve öğrenci fırsatlarına ulaşmak |
| Çalışanlar | İş, konaklama ve şehir içi hizmetleri yönetmek |
| Tüccarlar ve satıcılar | Hizmetlerini listelemek ve müşteriye ulaşmak |
| Yöneticiler | Platformu, kullanıcıları ve işlemleri denetlemek |

### Temel Hedefler

- Kullanıcı dostu ve hızlı bir web deneyimi sunmak
- Rezervasyon, ödeme, mesajlaşma ve değerlendirme süreçlerini bir araya getirmek
- Hesap türlerine göre yetki sınırlarını netleştirmek
- Çok dilli ve mobil uyumlu bir arayüz hazırlamak
- Güvenli, şeffaf ve genişletilebilir bir yapı geliştirmek

## Ana Özellikler

### Kullanıcı Özellikleri

- Hesap oluşturma, giriş ve oturum yönetimi
- Hizmet arama ve ilan detaylarını görüntüleme
- Rezervasyon oluşturma ve rezervasyon geçmişi
- Wallet, bakiye, ödeme ve faturalar
- Bildirimler ve kullanıcı mesajları
- Şikayet, anlaşmazlık ve belge ekleme
- Öğrenci, satıcı ve kimlik doğrulama işlemleri
- Jimi adlı yapay zekâ destekli yardım sistemi

### Satıcı Özellikleri

- Hizmet ve ilan oluşturma
- Satıcı profilini ve mağaza bilgilerini düzenleme
- Rezervasyonları görüntüleme ve yönetme
- Gelir, faturalar ve değerlendirmeler
- İşletme türü, şehir ve iletişim bilgilerini belirtme
- Doğrulama ve güvenlik rozeti alma

### Yönetici Özellikleri

- Kullanıcıları görüntüleme, engelleme veya silme
- Satıcı, kimlik ve öğrenci doğrulamalarını inceleme
- Rezervasyon, ödeme ve anlaşmazlıkları yönetme
- Şikayet ve raporları değerlendirme
- Kategorileri ve platform ayarlarını düzenleme
- Bakım modunu ve kayıt, para yatırma veya çekme seçeneklerini kontrol etme

## Analiz ve Tasarım

Platform, bağımsız ve ilişkili modüllerden oluşur:

```text
Kullanıcı / Satıcı / Yönetici
              |
        Web Arayüzü
              |
       Express REST API
              |
------------------------------------------------
| Kimlik | İlanlar | Rezervasyon | Ödeme     |
| Mesaj  | Değerlendirme | Onay | Yönetim   |
------------------------------------------------
              |
         JSON Veri Dosyaları
```

### Ana Süreç

```text
Hizmeti seç
  -> Rezervasyon oluştur
  -> Ödeme Escrow kapsamında bekletilir
  -> Satıcı hizmeti gerçekleştirir
  -> Kullanıcı hizmeti onaylar
  -> Ödeme satıcıya aktarılır
  -> Fatura ve değerlendirme oluşturulur
```

Uygulamada kullanıcı, satıcı ve yönetici için farklı sayfalar kullanılır. Arayüz HTML, JavaScript ve Tailwind CSS ile hazırlanmıştır. Arayüz Türkçe, İngilizce ve Arapça dil seçeneklerini ve LTR/RTL yön desteğini içerir.

## Teknolojiler

| Katman | Kullanılan Teknoloji |
|---|---|
| Frontend | HTML5, JavaScript, Tailwind CSS |
| Backend | Node.js, Express 5 |
| Veri Depolama | JSON veri dosyaları |
| Kimlik Doğrulama | Session cookie ve bcrypt |
| Yapay Zekâ | Google Gemini API |
| İkonlar | Lucide Icons |
| Fontlar | Plus Jakarta Sans, Cairo |
| Geliştirme | Nodemon, dotenv |

> Mevcut sürüm geliştirme ve demo amaçlı JSON dosyası kullanmaktadır. Gerçek bir production ortamında PostgreSQL veya benzeri bir veritabanına geçilmelidir.

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18 veya üzeri
- npm
- Modern bir web tarayıcısı
- Jimi için isteğe bağlı Gemini API anahtarı

### Kurulum

```bash
npm install
```

Proje kök dizininde `.env` dosyası oluşturun:

```env
PORT=5000
GEMINI_API_KEY=gemini_api_anahtariniz
GEMINI_MODEL=gemini-2.5-flash
```

Sunucuyu başlatın:

```bash
npm start
```

Geliştirme modu için:

```bash
npm run dev
```

Tarayıcıdan açın:

```text
http://127.0.0.1:5000
```

### İlk Yönetici Hesabı

`.env` dosyasına yönetici bilgilerini ekleyin:

```env
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=guclu_bir_sifre_12
ADMIN_NAME=RotaSmart Admin
```

Ardından:

```bash
npm run admin:create
```

API anahtarı ve `.env` dosyası asla browser koduna veya Git deposuna eklenmemelidir.

## API Modülleri

REST API modülleri `/api` altında çalışır:

| Modül | İşlev |
|---|---|
| `/api/auth` | Kayıt, giriş, oturum ve hesaplar |
| `/api/listings` | İlan ekleme, düzenleme ve görüntüleme |
| `/api/categories` | Hizmet kategorileri |
| `/api/countries` | Ülke ve lokasyon verileri |
| `/api/merchants` | Satıcı profilleri ve dashboard verileri |
| `/api/bookings` | Rezervasyon ve anlaşmazlık işlemleri |
| `/api/reviews` | Kullanıcı değerlendirmeleri |
| `/api/payments` | Ödeme, fatura ve Escrow işlemleri |
| `/api/wallet` | Bakiye, para yatırma ve çekme |
| `/api/chats` | Mesajlaşma ve presence |
| `/api/notifications` | Bildirimler |
| `/api/complaints` | Şikayet yönetimi |
| `/api/verification` | Kimlik, KYC ve öğrenci doğrulaması |
| `/api/admin` | Yönetici işlemleri |
| `/api/settings` | Bakım ve platform ayarları |
| `/api/ai/chat` | Jimi yapay zekâ sohbeti |

## Güvenlik

- Password değerleri `bcryptjs` ile hashlenir.
- Oturumlar güvenli ve rastgele tokenlar kullanır.
- Session cookie `HttpOnly` olarak tanımlanır.
- Hassas belgeler public statik klasöründen ayrı tutulur.
- Korumalı API alanlarında hesap ve rol kontrolü yapılır.
- Jimi yalnızca yetkili kullanıcılar için kullanılabilir.
- Şifreler, doğrulama kodları ve invoice PIN bilgilerinin yapay zekâya gönderilmesi engellenir.
- CORS ve bakım modu gibi platform kontrolleri uygulanır.

Production ortamında HTTPS, gerçek database, CSRF koruması, MFA, rate limiting, audit log, secret rotation ve dosya taraması da eklenmelidir.

## Sonuç, Gelecek Geliştirmeler ve Kaynaklar

### Şu Anda Tamamlananlar

- Çok dilli ve responsive ana arayüz
- Kullanıcı, satıcı ve yönetici panelleri
- Hesap yönetimi ve oturum sistemi
- İlan, kategori, rezervasyon ve değerlendirme modülleri
- Wallet, fatura, ödeme ve Escrow akışı
- Mesajlaşma, bildirim, şikayet ve anlaşmazlık modülleri
- Kimlik, öğrenci ve satıcı doğrulama sistemi
- Yönetici ayarları ve bakım modu
- Gemini API ile Jimi yardım sistemi

### Gelecek Geliştirmeler

- PostgreSQL veya MongoDB geçişi
- Gerçek ödeme sağlayıcısı entegrasyonu
- Otomatik testler ve CI/CD
- WebSocket ile gerçek zamanlı sohbet ve bildirim
- Harita, konum ve rota entegrasyonu
- Gelişmiş arama ve kişiselleştirilmiş öneriler
- Mobil uygulama veya PWA desteği
- Docker tabanlı deployment
- MFA, audit log ve ileri düzey güvenlik kontrolleri
- SaaS kiracı yapısı ve çoklu ülke desteği

### Kaynaklar

- [Node.js](https://nodejs.org/docs/latest/api/)
- [Express.js](https://expressjs.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Google Gemini API](https://ai.google.dev/gemini-api/docs)
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- [dotenv](https://github.com/motdotla/dotenv)
- [LowDB](https://github.com/typicode/lowdb)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
