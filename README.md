# Aesthetic AI — Klinik Asistanı (MVP)

## Kurulum adımları
1. `npm install`
2. `.env.example` dosyasını `.env` olarak kopyalayın.
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run prisma:seed`
6. `npm run dev`

## Dosya ağacı
- `src/app`: sayfalar ve API route handler'lar
- `src/components/ui`: temel UI bileşenleri
- `src/components`: uygulama bileşenleri
- `src/lib`: auth, db, ai, rbac, yardımcılar
- `prisma`: veri şeması ve seed
- `docs/PRODUCT_BLUEPRINT.md`: PRD + IA + API + sprint planı

## Not
Bu sistem karar destek amaçlıdır; kesin tanı koymaz.
