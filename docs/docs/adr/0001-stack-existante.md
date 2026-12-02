# 0001 — Conserver la stack existante

Date : 2026-10-26 · Statut : acceptée

## Contexte
Le portfolio existe déjà : Vue.js (front), FastAPI (back), PostgreSQL (base), front sur Vercel, API sur Render. Il sert aujourd'hui à chercher un stage ou un emploi. Budget zéro, 10 h par semaine, développement avec un agent IA.

## Décision
**On améliore l'existant** et on ne réécrit rien sans ADR. Les versions exactes et l'hébergeur de la base sont relevés par l'audit (`current-state.md`).

## Conséquences
- Pas de risque de régression d'une migration complète.
- Le prérendu et le contenu dans le dépôt se greffent sur l'existant (ADR 0003, 0004).
- Les dettes techniques éventuelles (versions anciennes) sont traitées par lots.

## Alternatives rejetées
- Réécriture en Nuxt ou Next.js dès maintenant : coût élevé, gain non prouvé avant l'audit.
- Site statique sans backend : le formulaire de contact et les mesures agrégées y perdent du contrôle.
