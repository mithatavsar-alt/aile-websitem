import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({ data: { ad: "Dr. Müjde Ocak", rol: "doktor" } });

  const p1 = await prisma.patient.create({
    data: { adSoyad: "Ayşe Demir", tel: "+905321112233", notlar: "Hassas cilt" }
  });
  const p2 = await prisma.patient.create({
    data: { adSoyad: "Selin Aksoy", tel: "+905334445566", notlar: "Alerji öyküsü" }
  });
  const p3 = await prisma.patient.create({
    data: { adSoyad: "Merve Kaya", tel: "+905355556677", notlar: "Düzenli takip" }
  });

  await prisma.consent.create({
    data: { patientId: p2.id, kvkk: true, fotoIzin: true, tahlilIzin: true, whatsappIzin: true, marketingIzin: false }
  });

  await prisma.reminder.createMany({
    data: [
      { patientId: p1.id, kanal: "whatsapp", hedefTarih: new Date(), planlananGonderim: new Date(), durum: "bekliyor" },
      { patientId: p2.id, kanal: "whatsapp", hedefTarih: new Date(), planlananGonderim: new Date(), durum: "bekliyor" }
    ]
  });

  await prisma.auditLog.create({
    data: { userId: user.id, action: "VIEW", entity: "PATIENT", entityId: p2.id, ip: "127.0.0.1" }
  });

  console.log("Seed tamamlandı");
  void p3;
}

main().finally(() => prisma.$disconnect());
