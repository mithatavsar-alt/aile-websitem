import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { hastalar } from "@/lib/mock-data";

export default function HastaDetayPage({ params }: { params: { id: string } }) {
  const hasta = hastalar.find((h) => h.id === params.id);
  if (!hasta) return notFound();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{hasta.adSoyad}</h2>
      <Card>
        <p><b>Telefon:</b> {hasta.tel}</p>
        <p><b>Doğum Tarihi:</b> {hasta.dogumTarihi ?? "-"}</p>
        <p><b>Notlar:</b> {hasta.notlar ?? "-"}</p>
      </Card>
      <Card>
        <h3 className="mb-2 font-medium">Dikkat Edilecekler</h3>
        <ul className="list-disc pl-5 text-sm">
          {(hasta.dikkatEdilecekler ?? ["Kritik uyarı bulunamadı"]).map((d) => <li key={d}>{d}</li>)}
        </ul>
      </Card>
    </div>
  );
}
