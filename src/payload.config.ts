import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { fr } from "@payloadcms/translations/languages/fr";
import { databaseUrl } from "./lib/db-url";

import { Users } from "./collections/Users";
import { Departs } from "./collections/Departs";
import { Reservations } from "./collections/Reservations";
import { Settings } from "./collections/Settings";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || undefined,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " · Norts Ride admin" },
  },
  i18n: { supportedLanguages: { fr }, fallbackLanguage: "fr" },
  collections: [Reservations, Departs, Users],
  globals: [Settings],
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    // Pendant le build (migrations, seed) : connexion directe de Neon ; sinon l'URL poolée.
    pool: { connectionString: databaseUrl(process.env.PAYLOAD_DIRECT_DB === "1") || "" },
    migrationDir: path.resolve(dirname, "migrations"),
    push: false,
  }),
});
