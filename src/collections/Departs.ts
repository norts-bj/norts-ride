import type { CollectionConfig } from "payload";

// Un départ = un jour où Norts Ride emmène des passagers. Tu crées autant de départs que tu veux,
// avec le nombre de places de chacun. Seuls les départs « Ouvert à la réservation » sont visibles sur le site.
export const Departs: CollectionConfig = {
  slug: "departs",
  labels: { singular: "Départ", plural: "Départs" },
  defaultSort: "date",
  admin: {
    useAsTitle: "titre",
    defaultColumns: ["titre", "places", "ouvert"],
    description: "Les dates proposées sur le site. Les places restantes se calculent toutes seules avec les réservations.",
  },
  access: { read: () => true },
  fields: [
    {
      name: "date",
      label: "Date",
      type: "date",
      required: true,
      admin: { date: { pickerAppearance: "dayOnly", displayFormat: "EEEE d MMMM yyyy" } },
    },
    {
      name: "titre",
      label: "Nom affiché",
      type: "text",
      admin: {
        description: "Ex : « Samedi 2 janvier ». Laisse vide : il est rempli tout seul à partir de la date.",
      },
    },
    { name: "heure", label: "Heure de départ", type: "text", admin: { description: "Ex : 7 h 30. Optionnel." } },
    {
      name: "places",
      label: "Nombre de places",
      type: "number",
      required: true,
      min: 1,
      defaultValue: 20,
    },
    {
      name: "ouvert",
      label: "Ouvert à la réservation",
      type: "checkbox",
      defaultValue: true,
      admin: { description: "Décoche pour retirer ce départ du site sans le supprimer." },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?.date && !data.titre) {
          const d = new Date(data.date);
          const t = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Porto-Novo" });
          data.titre = t.charAt(0).toUpperCase() + t.slice(1);
        }
        return data;
      },
    ],
  },
};
