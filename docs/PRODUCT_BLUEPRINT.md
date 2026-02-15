# 1) PRD
- Ürün: Aesthetic AI — Klinik Asistanı
- Kullanıcılar: Admin, Doktor, Asistan
- Temel değer: Foto + tahlil verisinden klinisyene karar destek, hatırlatma otomasyonu, KVKK uyumlu kayıt

# 2) Bilgi Mimarisi & Flow
- Sol menü: Dashboard / Hastalar / Yeni Analiz / Bulgular / Hatırlatmalar / Ayarlar
- Akış: Hasta oluştur → rıza kaydı → foto yükleme → kalite kontrol → bulgu düzenleme/onay → işlem kaydı → hatırlatma planlama

# 3) Ekranlar + React bileşenleri
- Dashboard: KPI, randevular, yapılacaklar, dikkat kartı
- Hastalar: liste + detay
- Yeni Analiz: 3 açı foto yükleme
- Bulgular: AI JSON listesi + doktor düzenleme + not
- Hatırlatmalar: yaklaşan mesajlar + Mesaj Kopyala
- Ayarlar: WhatsApp stub
- Bileşenler: `Sidebar`, `PhotoUpload`, `FindingsEditor`, `Button`, `Card`, `Input`, `Textarea`

# 4) Veri Modeli + ER (metinsel)
- User 1—N AuditLog
- Patient 1—N Consent, PhotoSet, LabReport, AiReport, Procedure, Reminder
- PhotoSet 1—N Photo
- LabReport 1—N LabValue
- Procedure 1—N Reminder
- AiReport N—1 Patient, N—1 PhotoSet, N—0..1 LabReport

# 5) API Tasarımı (REST)
- `/api/patients` GET/POST
- `/api/patients/:id` GET
- `/api/patients/:id/consents` POST
- `/api/patients/:id/photo-sets` POST
- `/api/photo-upload` POST
- `/api/patients/:id/labs` POST
- `/api/patients/:id/procedures` POST
- `/api/ai/quality-check` POST
- `/api/ai/face-analysis` POST
- `/api/ai/lab-flags` POST
- `/api/reminders/schedule` POST
- `/api/whatsapp/webhook` POST
- Yanıtlar JSON ve MVP için mock/stub

# 6) AI Modülü Prompt/Şema
- Kalite kontrol: `overall_ok`, `photos[]`, `recommendations[]`
- Yüz analizi: `findings[]`, `summary`, `disclaimer`
- Tahlil bayrakları: `flags[]`, `healing_notes[]`, `disclaimer`
- Tıbbi teşhis/tedavi önerisi yok, sadece bayrak

# 7) WhatsApp Motoru
- Kural: `son_islem_tarihi + tekrar_araligi_ay`
- T-14 ve T-3 kuyruklama hedeflenir (MVP: schedule endpoint stub)
- Opt-out: webhook üzerinden DUR yönetimi

# 8) KVKK / Güvenlik / RBAC
- Açık rıza alanları modelde mevcut
- Audit log tablosu ve seed kaydı var
- Rol bazlı izin matrisi `src/lib/rbac.ts`
- Uyarı metni: “Bu rapor yapay zeka destekli ön değerlendirmedir...”

# 9) MVP→V1→V2
- MVP: Mock AI + panel + temel CRUD + hatırlatma kopyalama
- V1: Gerçek S3 signed URL, WhatsApp Business API, OCR
- V2: Çoklu klinik, gelişmiş raporlama, model izleme

# 10) Repo yapısı + kritik dosyalar
- `src/app/*` sayfalar ve route handler'lar
- `src/lib/ai.ts`, `src/lib/auth.ts`, `src/lib/db.ts`, `src/lib/rbac.ts`
- `prisma/schema.prisma`, `prisma/seed.ts`
