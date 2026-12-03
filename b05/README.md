# Serveur de la boutique Sugu Fanga

Serveur Node.js (module node:http) de la boutique Sugu Fanga (Badalabougou, Bamako) —
exercice du bloc B05, module « Développement Web & API », ITMA, Licence 3 Génie
Informatique, 2026-2027.

## Prérequis
- Node.js 24 LTS

## Installation
cd b05/src/server.js
npm install

## Lancement
npm run dev

## Routes disponibles
| Méthode | Chemin | Réponse |
|---|---|---|
| GET | / | message d'accueil (texte) |
| GET | /produits | Les produits |
| GET | /horaires | L'heure d'ouverture |
| GET | /contact  | Le contact |