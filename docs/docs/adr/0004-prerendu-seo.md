# 0004 — Prérendu pour le SEO

Date : 2026-10-26 · Statut : **à décider après l'audit et un prototype**

## Contexte
La récupération de la page n'a renvoyé que le `<head>` : le contenu est probablement rendu seulement par JavaScript (à confirmer par `view-source`). Les robots qui n'exécutent pas JavaScript ne voient pas la page, et le titre est modifié à l'exécution.

## Options
| Option | Pour | Contre |
|---|---|---|
| `vite-ssg` (prérendu à la construction) | Garde le routeur et le code existants, effort modéré | Convient aux pages statiques ; certaines bibliothèques doivent être compatibles |
| Nuxt | Rendu serveur ou statique intégré, SEO natif | Migration plus lourde |
| Rester en SPA + rendu dynamique de service tiers | Peu de code | Service de plus, fragile |

## Décision
**À prendre** après un prototype jetable sur une branche : mesurer l'effort, le risque, le résultat sur le HTML initial. Critère : le texte, les titres et les métadonnées sont dans la réponse HTTP initiale de chaque page.

## Conséquences attendues
Meilleure indexation et aperçus de partage fiables ; un coût de construction ; des tests du HTML initial en CI.
