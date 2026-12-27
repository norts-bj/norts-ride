# Norts Ride

Page de réservation des trajets Norts Ride pour les Vodun Days à Ouidah (2 au 9 janvier 2027).

Site statique : un seul `index.html`, sans build. Le formulaire ouvre WhatsApp avec un message de réservation déjà rempli.

## Réglages

En haut du script de `index.html` :

- `WA` : numéro WhatsApp qui reçoit les réservations, au format international sans `+` (ex. `2290166325353`).
- `JOURS` : jours de départ proposés. Laisser vide pour proposer tous les jours du 2 au 9 janvier.
- `PRIX` : prix par place, aller-retour et aller simple.

## Déploiement Vercel

Importer le dépôt dans Vercel, Framework Preset « Other », sans commande de build ni dossier de sortie.
