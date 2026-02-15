"use client";

import { hatirlatmalar } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HatirlatmalarPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Hatırlatmalar</h2>
      {hatirlatmalar.map((r) => (
        <Card key={r.id} className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium">{r.adSoyad} — {r.tip.toUpperCase()}</p>
            <p className="text-sm text-slate-600">Hedef tarih: {r.hedefTarih}</p>
          </div>
          <Button onClick={() => navigator.clipboard.writeText(r.mesaj)}>Mesaj Kopyala</Button>
        </Card>
      ))}
    </div>
  );
}
