# Portfolio

[Eyüp Zeki Salihoğlu](https://github.com/salihoglueyup)'nun kişisel sitesi: hizmetler, projeler ve özgeçmiş.

Next.js (App Router), TypeScript, Tailwind CSS ve MDX.

## Çalıştırma

Node 22 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Kontroller:

```bash
npm run lint
npm run build
```

## İçerik güncelleme

| Ne | Nerede |
|---|---|
| Ad, tanıtım, iletişim, teknolojiler | `lib/data/profile.ts` |
| Hizmet kartları | `lib/data/services.ts` |
| Çalışma adımları | `lib/data/process.ts` |
| Deneyim, eğitim, sertifikalar | `lib/data/resume.ts` |
| Projeler | `content/projeler/*.mdx` |
| Renkler | `app/globals.css` içindeki `@theme` |

Yeni proje için `content/projeler/_sablon.mdx` dosyasını kopyala. Her dosya `/projeler/<ad>` sayfası olur; en az bir proje yayında kalmalı.

Yalnızca doğrulanabilir ve paylaşmaya yetkili olduğun bilgileri ekle.

## Haklar

© Eyüp Zeki Salihoğlu. Tüm hakları saklıdır. Kod incelenebilir; izinsiz kopyalanamaz veya yeniden yayınlanamaz.
