import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function GirisPage() {
  return (
    <div className="mx-auto mt-16 max-w-md">
      <Card className="space-y-3">
        <h2 className="text-xl font-semibold">Giriş</h2>
        <Input placeholder="E-posta" type="email" />
        <Input placeholder="Şifre" type="password" />
        <Button>Giriş Yap</Button>
      </Card>
    </div>
  );
}
