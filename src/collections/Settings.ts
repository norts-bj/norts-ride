import type { GlobalConfig } from "payload";

export const Settings: GlobalConfig = {
  slug: "settings",
  label: "Réglages Norts Ride",
  admin: { group: "Réglages" },
  access: { read: () => true },
  fields: [
    {
      name: "whatsappNumber",
      label: "Numéro WhatsApp",
      type: "text",
      defaultValue: "2290166325353",
      admin: { description: "Chiffres seulement, indicatif sans + (ex : 2290166325353)." },
      validate: (v: string | null | undefined) => !v || /^\d{6,15}$/.test(v) || "Chiffres seulement, 6 à 15",
    },
    { name: "prixAllerRetour", label: "Prix aller-retour (F par place)", type: "number", required: true, defaultValue: 10000, min: 0 },
    { name: "prixAller", label: "Prix aller simple (F par place)", type: "number", required: true, defaultValue: 5000, min: 0 },
    {
      name: "pointsRamassage",
      label: "Points de ramassage proposés",
      type: "array",
      admin: { description: "Le client peut aussi écrire un autre lieu." },
      fields: [{ name: "nom", label: "Nom", type: "text", required: true }],
      defaultValue: [{ nom: "Kpota" }],
    },
  ],
};
