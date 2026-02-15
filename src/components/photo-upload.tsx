"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const slots = [
  ["front", "Ön"],
  ["angle45", "45° Görünüm — Yüzü hafif sağa çevirin"],
  ["profile", "Profil — Yüzü tam yana çevirin"]
] as const;

export function PhotoUpload() {
  const [files, setFiles] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Yüz Fotoğrafı Yükleme</h1>
      <p className="text-sm text-slate-600">En iyi sonuç için 3 açıdan yükleyin. En az 1 fotoğraf gereklidir.</p>
      <div className="grid gap-4 md:grid-cols-3">
        {slots.map(([key, title]) => (
          <Card key={key} className="space-y-3">
            <h3 className="font-medium">{title}</h3>
            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={(e) => setFiles((prev) => ({ ...prev, [key]: e.target.files?.[0]?.name ?? "" }))}
            />
            <p className="text-xs text-slate-500">{files[key] || "Dosya seçilmedi"}</p>
          </Card>
        ))}
      </div>
      <Button>Kalite Kontrole Devam →</Button>
      <p className="text-xs text-slate-500">Fotoğraflar yalnızca analiz amacıyla kullanılır ve KVKK kapsamında korunur.</p>
    </div>
  );
}
