import { getDeparts, getSettings } from "@/lib/ride";
import { NortsLogo } from "@/components/norts-logo";
import { Bus } from "@/components/bus";
import { BookingForm } from "@/components/booking-form";

// Lecture de la base à chaque visite : les places restantes sont toujours à jour.
export const dynamic = "force-dynamic";

const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") + " F";

export default async function Home() {
  const [departs, settings] = await Promise.all([getDeparts(), getSettings()]);
  return (
    <>
      <header className="band hero">
        <div className="wrap top">
          <div>
            <p className="brand" aria-label="Norts Ride">
              <NortsLogo className="mark" />
              <b className="ride">RIDE</b>
            </p>
            <h1>Ta place pour les Vodun Days à Ouidah</h1>
            <p className="lead">Départ de Cotonou avec un chauffeur de confiance. Jus et casse-croûte offerts à l&apos;aller.</p>
            <div className="price">
              <div>
                <strong>{fmt(settings.prixAR)}</strong>aller-retour
              </div>
              <div>
                <strong>{fmt(settings.prixAller)}</strong>aller simple
              </div>
            </div>
          </div>
          <Bus />
        </div>
      </header>

      <main className="band">
        <div className="wrap grid">
          <BookingForm departs={departs} settings={settings} />
          <aside>
            <h3>Comment ça marche</h3>
            <ol>
              <li>Tu choisis ton jour, ton trajet et ton point de ramassage, puis tu réserves.</li>
              <li>Tu reçois un code de réservation, et je te contacte pour confirmer ta place et le paiement.</li>
              <li>Le jour du départ, on passe te prendre au point de ramassage.</li>
            </ol>
            <div className="box">Si le départ ne peut pas se faire, tu es remboursé.</div>
          </aside>
        </div>
      </main>

      <footer className="band">
        <div className="wrap">
          Norts Ride · Vodun Days, du 2 au 9 janvier 2027 à Ouidah
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/admin">Administration</a>
        </div>
      </footer>
    </>
  );
}
