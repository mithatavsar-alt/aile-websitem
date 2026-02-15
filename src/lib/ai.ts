import { Finding } from "@/lib/types";

export function kaliteKontrolStub() {
  return {
    overall_ok: true,
    photos: [
      { angle: "front", score: 0.86, issues: [] },
      { angle: "angle45", score: 0.62, issues: ["ışık yetersiz"] },
      { angle: "profile", score: 0.81, issues: [] }
    ],
    recommendations: ["45° fotoğrafı daha aydınlık bir ortamda tekrar çekin."]
  };
}

export function yuzAnalizStub(): { findings: Finding[]; summary: Record<string, number>; disclaimer: string } {
  return {
    findings: [
      {
        key: "alin_yatay_cizgi",
        title: "Alın",
        desc: "Yatay mimik çizgileri",
        severity: "Orta",
        confidence: 0.78,
        notes: "Dinamik kırışıklıklar orta seviyede."
      },
      {
        key: "goz_cevresi_kaz_ayagi",
        title: "Göz Çevresi",
        desc: "Kaz ayağı çizgileri",
        severity: "Belirgin",
        confidence: 0.82,
        notes: "Mimik hattında belirginleşme mevcut."
      }
    ],
    summary: { hafif: 0, orta: 1, belirgin: 1 },
    disclaimer:
      "Bu rapor yapay zeka destekli ön değerlendirmedir. Kesin tanı değildir; tedavi kararı hekime aittir."
  };
}

export function labFlagsStub() {
  return {
    flags: [
      {
        key: "alerji_riski",
        level: "uyarı",
        reason: "IgE yüksekliği şüphesi — klinisyen değerlendirmesi gerekir."
      }
    ],
    healing_notes: [
      "İnflamasyon belirteçleri yüksekse işlem sonrası iyileşme uzayabilir — klinisyen kontrolü önerilir."
    ],
    disclaimer: "Tedavi kararı hekime aittir."
  };
}
