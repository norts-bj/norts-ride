import type { CollectionConfig } from "payload";

// Réservations faites sur le site. Elles sont créées par le formulaire public (côté serveur),
// jamais par l'API ouverte : seuls les administrateurs peuvent les lire ou les modifier.
const loggedIn = ({ req }: { req: { user?: unknown } }) => !!req.user;

export const Reservations: CollectionConfig = {
  slug: "reservations",
  labels: { singular: "Réservation", plural: "Réservations" },
  defaultSort: "-createdAt",
  admin: {
    useAsTitle: "code",
    defaultColumns: ["code", "nom", "depart", "places", "total", "statut"],
    description: "« Annulée » libère les places. « En attente » et « Confirmée » les comptent.",
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: "code", label: "Code", type: "text", unique: true, index: true, admin: { readOnly: true } },
    { name: "depart", label: "Départ", type: "relationship", relationTo: "departs", required: true },
    { name: "nom", label: "Nom", type: "text", required: true },
    { name: "telephone", label: "Téléphone", type: "text", required: true },
    {
      name: "trajet",
      label: "Trajet",
      type: "select",
      required: true,
      defaultValue: "ar",
      options: [
        { label: "Aller-retour", value: "ar" },
        { label: "Aller simple", value: "aller" },
      ],
    },
    { name: "places", label: "Places", type: "number", required: true, min: 1, max: 20, defaultValue: 1 },
    { name: "ramassage", label: "Point de ramassage", type: "text", required: true },
    { name: "total", label: "Total (F)", type: "number", admin: { readOnly: true } },
    {
      name: "statut",
      label: "Statut",
      type: "select",
      required: true,
      defaultValue: "attente",
      options: [
        { label: "En attente", value: "attente" },
        { label: "Confirmée", value: "confirmee" },
        { label: "Annulée", value: "annulee" },
      ],
    },
    { name: "note", label: "Note interne", type: "textarea" },
  ],
};
