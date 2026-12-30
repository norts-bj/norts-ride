import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font" });

export const metadata: Metadata = {
  title: "Norts Ride Ouidah",
  description:
    "Réserve ta place pour les Vodun Days à Ouidah avec Norts Ride : aller-retour depuis Cotonou, jus et casse-croûte offerts à l'aller.",
};

export const viewport: Viewport = { themeColor: "#9c3418", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
