export type Rol = "admin" | "doktor" | "asistan";

export interface Hasta {
  id: string;
  adSoyad: string;
  tel: string;
  dogumTarihi?: string;
  notlar?: string;
  dikkatEdilecekler?: string[];
}

export interface Hatirlatma {
  id: string;
  patientId: string;
  adSoyad: string;
  tip: "botox" | "dolgu";
  hedefTarih: string;
  durum: "bekliyor" | "gonderildi";
  mesaj: string;
}

export interface Finding {
  key: string;
  title: string;
  desc: string;
  severity: "Hafif" | "Orta" | "Belirgin";
  confidence: number;
  notes: string;
}
