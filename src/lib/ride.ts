import "server-only";
import { getPayload } from "payload";
import config from "@payload-config";

export const payload = () => getPayload({ config });

export type DepartView = { id: number; titre: string; heure: string | null; restantes: number };
export type RideSettings = { whatsapp: string; prixAR: number; prixAller: number; points: string[] };

export async function getSettings(): Promise<RideSettings> {
  const s = await (await payload()).findGlobal({ slug: "settings" });
  const points = (s.pointsRamassage || []).map((p) => p.nom).filter(Boolean);
  return {
    whatsapp: (s.whatsappNumber || "").replace(/\D/g, ""),
    prixAR: s.prixAllerRetour ?? 10000,
    prixAller: s.prixAller ?? 5000,
    points: points.length ? points : ["Kpota"],
  };
}

// Places prises sur un départ : toutes les réservations sauf les annulées.
export async function placesPrises(departId: number) {
  const p = await payload();
  const { docs } = await p.find({
    collection: "reservations",
    where: { and: [{ depart: { equals: departId } }, { statut: { not_equals: "annulee" } }] },
    limit: 1000,
    depth: 0,
    pagination: false,
    select: { places: true },
  });
  return docs.reduce((n, r) => n + (r.places || 0), 0);
}

// Départs ouverts dont la date n'est pas passée, avec leurs places restantes.
export async function getDeparts(): Promise<DepartView[]> {
  const p = await payload();
  const debutDuJour = new Date();
  debutDuJour.setUTCHours(0, 0, 0, 0);
  const { docs } = await p.find({
    collection: "departs",
    where: { and: [{ ouvert: { equals: true } }, { date: { greater_than_equal: debutDuJour.toISOString() } }] },
    sort: "date",
    limit: 100,
    depth: 0,
  });
  return Promise.all(
    docs.map(async (d) => ({
      id: d.id,
      titre: d.titre || "",
      heure: d.heure || null,
      restantes: Math.max(0, (d.places || 0) - (await placesPrises(d.id))),
    })),
  );
}
