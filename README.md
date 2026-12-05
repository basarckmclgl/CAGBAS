# ÇAĞBAŞ Merkezi Yönetim

Bağımsız, tek yöneticili merkezi kontrol uygulaması.

## İlk modüller
- Proje envanteri
- GitHub depo ve kaynak inceleme
- Cloudflare Pages / Workers / D1 envanteri
- ÇAĞBAŞ sitesi için kodsuz sayfa yönetimi
- Uzaktan uygulama lisans / etkinlik kontrolü
- Kontrollü ve kayıtlı proje kaldırma akışı

## Güvenlik mimarisi
GitHub ve Cloudflare erişim anahtarları hiçbir zaman tarayıcı kodunda tutulmayacak. Kimlik doğrulama ve sağlayıcı API çağrıları sunucu tarafında yürütülecek. Yıkıcı işlemler kapsam önizlemesi, açık onay ve işlem günlüğü gerektirecek.

## Durum
Bu commit yalnızca arayüz temelini oluşturur. Gerçek sağlayıcı bağlantıları, tek yönetici kimlik doğrulaması, kalıcı veri katmanı ve uzaktan istemci kontrolü henüz bağlanmamıştır.
