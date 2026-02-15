"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const menu = [
  ["/dashboard", "Dashboard"],
  ["/hastalar", "Hastalar"],
  ["/yeni-analiz", "Yeni Analiz"],
  ["/bulgular", "Bulgular"],
  ["/hatirlatmalar", "Hatırlatmalar"],
  ["/ayarlar", "Ayarlar"]
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-white p-4">
      <h1 className="mb-6 text-lg font-semibold">Aesthetic AI</h1>
      <nav className="space-y-1">
        {menu.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "block rounded-md px-3 py-2 text-sm",
              pathname.startsWith(href) ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
