import { Hasta, Hatirlatma } from "@/lib/types";

export const hastalar: Hasta[] = [
  {
    id: "p1",
    adSoyad: "Ayşe Demir",
    tel: "+905321112233",
    dogumTarihi: "1990-03-12",
    notlar: "Nazik cilt yapısı",
    dikkatEdilecekler: ["Antikoagülan kullanımı"]
  },
  {
    id: "p2",
    adSoyad: "Selin Aksoy",
    tel: "+905334445566",
    dogumTarihi: "1987-08-21",
    notlar: "Geçmiş alerji öyküsü",
    dikkatEdilecekler: ["Alerji riski"]
  },
  {
    id: "p3",
    adSoyad: "Merve Kaya",
    tel: "+905355556677",
    dogumTarihi: "1994-01-30",
    notlar: "Düzenli botox takibi"
  }
];

export const hatirlatmalar: Hatirlatma[] = [
  {
    id: "r1",
    patientId: "p1",
    adSoyad: "Ayşe Demir",
    tip: "botox",
    hedefTarih: "2026-03-14",
    durum: "bekliyor",
    mesaj:
      "Merhaba Ayşe Demir, botoks uygulamanızın kontrol/tekrar zamanı yaklaşıyor. Uygunsanız randevu için bu mesaja 'RANDEVU' yazabilirsiniz."
  },
  {
    id: "r2",
    patientId: "p2",
    adSoyad: "Selin Aksoy",
    tip: "dolgu",
    hedefTarih: "2026-03-19",
    durum: "bekliyor",
    mesaj:
      "Merhaba Selin Aksoy, dolgu kontrol zamanınız yaklaşıyor. Uygun gün/saat aralığını paylaşır mısınız?"
  }
];
