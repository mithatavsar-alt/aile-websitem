import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { hatirlatmalar, hastalar } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Günaydın, Dr. Müjde Ocak 👋</h2>
      <div className="grid gap-4 md:grid-cols-4">
        <Card>Son 30 Gün İşlem: <b>48</b></Card>
        <Card>Geri Dönüş (%): <b>%76</b></Card>
        <Card>İptal: <b>4</b></Card>
        <Card>Bekleyen Hatırlatma: <b>{hatirlatmalar.length}</b></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-2 font-medium">Bugünkü Randevular</h3>
          <ul className="space-y-1 text-sm">
            {hastalar.slice(0, 2).map((h) => <li key={h.id}>{h.adSoyad} — 14:30</li>)}
          </ul>
        </Card>
        <Card>
          <h3 className="mb-2 font-medium">Yaklaşan Hatırlatmalar</h3>
          <ul className="space-y-2 text-sm">
            {hatirlatmalar.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-2">
                <span>{r.adSoyad} ({r.tip})</span>
                <Button variant="outline">Mesaj Kopyala</Button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card>
        <h3 className="mb-2 font-medium">Dikkat Edilecekler</h3>
        <ul className="list-disc pl-5 text-sm">
          <li>Alerji öyküsü olan hastalarda işlem öncesi teyit.</li>
          <li>Antikoagülan kullanan hastalarda kanama riski.</li>
          <li>Sınır laboratuvar değerlerinde klinik onay zorunlu.</li>
        </ul>
      </Card>
    </div>
  );
}
