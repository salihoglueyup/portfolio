<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Çalışma düzeni

- Her tamamlanan işten sonra commit at ve `main` dalına push et.
- `npm run lint`, `npm test` ve `npm run build` geçmeden commit atma.
- Commit mesajı Türkçe ve `feat:`, `fix:`, `docs:` veya `chore:` ile başlar.
- Zorla push (`--force`) yapma, geçmişi yeniden yazma.
- Depo herkese açık: CV, telefon, anahtar, `.env` ve müşteri bilgisi asla eklenmez. Tek istisna: `npm run ozgecmis` ile sitedeki bilgilerden üretilen, telefonsuz `public/ozgecmis/` PDF'leri.
- Şirket işlerinde iç sistem adı, ekran görüntüsü ve depo linki koyma.
- `main` dalına her push siteyi yayınlar. `lint`, `test` ve `build` geçtiyse ayrıca sorulmaz.
- Şunlar yine onay ister: domain ve Vercel ayarları, hesap veya ücret gerektiren hizmetler, başka depolardaki değişiklikler, kullanıcı adına yeni iddia (deneyim, sertifika, müşteri, rakam) ve gizlilik konusu olan içerik.
