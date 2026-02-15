import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AyarlarPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Ayarlar</h2>
      <Card className="space-y-3">
        <h3 className="font-medium">WhatsApp Entegrasyonu (Stub)</h3>
        <Input placeholder="API Anahtarı" />
        <Input placeholder="Telefon Numarası Kimliği" />
        <Button>Kaydet</Button>
      </Card>
    </div>
  );
}
