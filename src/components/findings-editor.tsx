"use client";

import { useState } from "react";
import { yuzAnalizStub } from "@/lib/ai";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const levels = ["Hafif", "Orta", "Belirgin"] as const;

export function FindingsEditor() {
  const initial = yuzAnalizStub();
  const [items, setItems] = useState(initial.findings);
  const [note, setNote] = useState("");

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{initial.disclaimer}</div>
      {items.map((f, idx) => (
        <Card key={f.key} className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked />
            <span>{f.title} — {f.desc}</span>
          </label>
          <select
            className="rounded border px-2 py-1 text-sm"
            value={f.severity}
            onChange={(e) => {
              const next = [...items];
              next[idx] = { ...next[idx], severity: e.target.value as (typeof levels)[number] };
              setItems(next);
            }}
          >
            {levels.map((l) => <option key={l}>{l}</option>)}
          </select>
          <p className="text-xs text-slate-500">Güven skoru: {(f.confidence * 100).toFixed(0)}%</p>
        </Card>
      ))}
      <Card>
        <h3 className="mb-2 font-medium">Klinik Değerlendirme Notu</h3>
        <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={5} />
      </Card>
      <Card>Rapor Özeti: {items.length} bulgu tespit edildi.</Card>
      <Button>Kaydet</Button>
    </div>
  );
}
