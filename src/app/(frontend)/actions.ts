"use server";

import { revalidatePath } from "next/cache";
import { getSettings, payload, placesPrises } from "@/lib/ride";

export type ReservationState =
  | { ok: false; error?: string }
  | { ok: true; code: string; titre: string; places: number; total: number; trajet: string; ramassage: string };

const clean = (v: FormDataEntryValue | null, max = 120) => String(v ?? "").trim().slice(0, max);

function nouveauCode() {
  const c = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += c[Math.floor(Math.random() * c.length)];
  return `NR-${s}`;
}

// Enregistre une réservation après avoir vérifié qu'il reste assez de places sur le départ choisi.
export async function reserver(_prev: ReservationState, form: FormData): Promise<ReservationState> {
  const nom = clean(form.get("nom"), 80);
  const telephone = clean(form.get("telephone"), 30);
  const trajet = clean(form.get("trajet")) === "aller" ? "aller" : "ar";
  const places = Math.floor(Number(form.get("places")));
  const departId = Number(form.get("depart"));
  const choix = clean(form.get("ramassage"), 80);
  const ramassage = choix === "autre" ? clean(form.get("lieu"), 120) : choix;

  if (!nom) return { ok: false, error: "Écris ton nom." };
  if (telephone.replace(/\D/g, "").length < 8) return { ok: false, error: "Écris un numéro de téléphone valide." };
  if (!Number.isInteger(places) || places < 1 || places > 20) return { ok: false, error: "Choisis entre 1 et 20 places." };
  if (!ramassage) return { ok: false, error: "Précise ton point de ramassage." };

  const p = await payload();
  const depart = await p.findByID({ collection: "departs", id: departId, depth: 0, disableErrors: true });
  if (!depart || !depart.ouvert) return { ok: false, error: "Ce départ n'est plus disponible. Choisis-en un autre." };

  const restantes = (depart.places || 0) - (await placesPrises(depart.id));
  if (places > restantes) {
    return {
      ok: false,
      error: restantes > 0 ? `Il ne reste que ${restantes} place(s) pour ce départ.` : "Ce départ est complet. Choisis-en un autre.",
    };
  }

  const s = await getSettings();
  const total = places * (trajet === "ar" ? s.prixAR : s.prixAller);

  let code = nouveauCode();
  for (let i = 0; i < 5; i++) {
    const { totalDocs } = await p.count({ collection: "reservations", where: { code: { equals: code } } });
    if (!totalDocs) break;
    code = nouveauCode();
  }

  await p.create({
    collection: "reservations",
    overrideAccess: true,
    data: { code, depart: depart.id, nom, telephone, trajet, places, ramassage, total, statut: "attente" },
  });
  revalidatePath("/");
  return { ok: true, code, titre: depart.titre || "", places, total, trajet, ramassage };
}
