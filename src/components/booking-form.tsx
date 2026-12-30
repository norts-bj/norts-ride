"use client";

import { useActionState, useState } from "react";
import { reserver, type ReservationState } from "@/app/(frontend)/actions";
import type { DepartView, RideSettings } from "@/lib/ride";

const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") + " F";

export function BookingForm({ departs, settings }: { departs: DepartView[]; settings: RideSettings }) {
  const [state, action, pending] = useActionState<ReservationState, FormData>(reserver, { ok: false });
  const premier = departs.find((d) => d.restantes > 0);
  const [trajet, setTrajet] = useState("ar");
  const [places, setPlaces] = useState(1);
  const [departId, setDepartId] = useState(premier ? String(premier.id) : "");
  const [ramassage, setRamassage] = useState(settings.points[0]);
  const choisi = departs.find((d) => String(d.id) === departId);
  const max = Math.min(20, choisi?.restantes ?? 0);
  const total = (trajet === "ar" ? settings.prixAR : settings.prixAller) * places;

  if (state.ok) {
    const msg = `Bonjour, j'ai réservé avec Norts Ride. Code : ${state.code}.`;
    return (
      <div className="card done" role="status">
        <h2>Ta réservation est enregistrée</h2>
        <p className="code">{state.code}</p>
        <ul>
          <li>{state.titre}</li>
          <li>
            {state.places} place{state.places > 1 ? "s" : ""}, {state.trajet === "ar" ? "aller-retour" : "aller simple"}
          </li>
          <li>Ramassage : {state.ramassage}</li>
          <li>Total : {fmt(state.total)}</li>
        </ul>
        <p>Je te contacte au numéro que tu as donné pour confirmer ta place et le paiement. Garde ton code.</p>
        {settings.whatsapp && (
          <a className="ghost" href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">
            Une question ? Écris-moi sur WhatsApp
          </a>
        )}
      </div>
    );
  }

  if (!premier) {
    return (
      <div className="card">
        <h2>Réserver ma place</h2>
        <p>Les prochains départs arrivent bientôt. Reviens un peu plus tard.</p>
      </div>
    );
  }

  return (
    <form className="card" action={action}>
      <h2>Réserver ma place</h2>

      <label htmlFor="depart">Jour</label>
      <div className="days" role="radiogroup" aria-label="Jour">
        {departs.map((d) => (
          <label key={d.id} className={`day${d.restantes === 0 ? " full" : ""}`}>
            <input
              type="radio"
              name="depart"
              value={d.id}
              disabled={d.restantes === 0}
              checked={departId === String(d.id)}
              onChange={() => {
                setDepartId(String(d.id));
                setPlaces((p) => Math.min(p, Math.max(1, d.restantes)));
              }}
            />
            <span>
              <b>{d.titre}</b>
              {d.heure && <em>Départ {d.heure}</em>}
              <small>{d.restantes === 0 ? "Complet" : `${d.restantes} place${d.restantes > 1 ? "s" : ""} restante${d.restantes > 1 ? "s" : ""}`}</small>
            </span>
          </label>
        ))}
      </div>

      <label>Trajet</label>
      <div className="opts">
        <label className="opt">
          <input type="radio" name="trajet" value="ar" checked={trajet === "ar"} onChange={() => setTrajet("ar")} />
          <span>
            <b>Aller-retour</b>
            {fmt(settings.prixAR)} la place
          </span>
        </label>
        <label className="opt">
          <input type="radio" name="trajet" value="aller" checked={trajet === "aller"} onChange={() => setTrajet("aller")} />
          <span>
            <b>Aller simple</b>
            {fmt(settings.prixAller)} la place
          </span>
        </label>
      </div>

      <label htmlFor="places">Nombre de places</label>
      <input
        id="places"
        name="places"
        type="number"
        min={1}
        max={max}
        value={places}
        inputMode="numeric"
        onChange={(e) => setPlaces(Math.max(1, Math.min(max || 1, parseInt(e.target.value, 10) || 1)))}
      />

      <label htmlFor="nom">Ton nom</label>
      <input id="nom" name="nom" autoComplete="name" required maxLength={80} />

      <label htmlFor="telephone">Ton numéro (WhatsApp de préférence)</label>
      <input id="telephone" name="telephone" type="tel" autoComplete="tel" required inputMode="tel" placeholder="01 XX XX XX XX" />

      <label htmlFor="ramassage">Point de ramassage</label>
      <select id="ramassage" name="ramassage" value={ramassage} onChange={(e) => setRamassage(e.target.value)}>
        {settings.points.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
        <option value="autre">Autre lieu (préciser)</option>
      </select>
      {ramassage === "autre" && <input id="lieu" name="lieu" placeholder="Ton quartier ou un repère" required className="lieu" />}

      <div className="total">
        <span>Total à payer</span>
        <strong>{fmt(total)}</strong>
      </div>
      <button className="go" type="submit" disabled={pending}>
        {pending ? "Enregistrement…" : "Réserver ma place"}
      </button>
      <p className="err" role="status">
        {!state.ok && state.error}
      </p>
    </form>
  );
}
