# Portfolyo

Eyüp Zeki Salihoğlu'nun kişisel sitesi. Next.js, TypeScript ve Tailwind CSS.

## Çalıştırma

```bash
npm install
npm run dev
```

## İçerik güncelleme

Metinler `lib/data/` altındadır:

- `profile.ts`: ad, tanıtım, iletişim, teknolojiler
- `services.ts`: hizmet kartları
- Projeler `content/projeler/*.mdx` altındadır; yeni proje için `_sablon.mdx` dosyasını kopyala (her dosya `/projeler/<ad>` sayfası olur, en az bir yayında proje kalmalı)
- `process.ts`: çalışma adımları

Yalnızca doğrulanabilir ve paylaşmaya yetkili olduğun bilgileri ekle.

Renkler `app/globals.css` içindeki `@theme` bloğundadır.
