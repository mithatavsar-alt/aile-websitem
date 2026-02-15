import "./globals.css";
import { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { Providers } from "@/components/providers";

export const metadata = {
  title: "Aesthetic AI — Klinik Asistanı",
  description: "Dr. Müjde Ocak Estetik Klinik Asistanı"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <Providers>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 p-6">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
