// Données de départ, lancées par `payload run src/seed.ts` (à chaque build).
// Ne fait rien s'il existe déjà des départs : ce que tu changes dans l'admin n'est jamais écrasé.
import { getPayload } from "payload";
import config from "@payload-config";

const payload = await getPayload({ config });
const { totalDocs } = await payload.count({ collection: "departs" });
if (totalDocs === 0) {
  // Les 8 jours des Vodun Days, fermés tant que tu n'as pas mis ton nombre de places et coché « Ouvert ».
  for (let d = 2; d <= 9; d++) {
    await payload.create({
      collection: "departs",
      data: { date: `2027-01-0${d}T12:00:00.000Z`, places: 20, ouvert: false },
    });
  }
  console.log("Départs du 2 au 9 janvier créés (fermés).");
} else {
  console.log("Départs déjà présents : rien à faire.");
}
process.exit(0);
