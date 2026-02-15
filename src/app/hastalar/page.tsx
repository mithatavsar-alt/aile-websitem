import Link from "next/link";
import { hastalar } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";

export default function HastalarPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Hastalar</h2>
      <Card>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2">Ad Soyad</th>
              <th>Telefon</th>
              <th>Detay</th>
            </tr>
          </thead>
          <tbody>
            {hastalar.map((h) => (
              <tr key={h.id} className="border-b">
                <td className="py-2">{h.adSoyad}</td>
                <td>{h.tel}</td>
                <td><Link className="text-blue-700" href={`/hastalar/${h.id}`}>Aç</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
