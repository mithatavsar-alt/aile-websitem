import { Rol } from "@/lib/types";

const izinler: Record<Rol, string[]> = {
  admin: ["*"] ,
  doktor: ["hasta:okuma", "analiz:okuma", "analiz:onay", "islem:yonet"],
  asistan: ["hasta:okuma", "hasta:yazma", "medya:yukle", "hatirlatma:yonet"]
};

export function hasPermission(rol: Rol, permission: string) {
  return izinler[rol].includes("*") || izinler[rol].includes(permission);
}
