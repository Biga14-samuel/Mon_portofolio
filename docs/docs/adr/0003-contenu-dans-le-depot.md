# 0003 — Contenu éditorial dans le dépôt

Date : 2026-10-26 · Statut : **proposée, à confirmer par l'audit**

## Contexte
Le contenu (projets, parcours, textes FR/EN) doit être relu, versionné et facile à faire modifier par un agent IA sans exposer d'interface d'administration.

## Décision proposée
Contenu dans `content/` (Markdown + YAML, un fichier par projet et par langue), validé par un schéma Pydantic en CI, chargé en base par une commande `sync` si l'API doit l'exposer. **Pas de panneau d'administration public.**

## Conséquences
Historique Git, relecture en PR, aucune surface d'attaque d'administration. Édition par fichiers (moins confortable qu'un CMS).

## À vérifier avant d'adopter
Si le site a déjà un contenu édité en base ou un panneau d'administration, migrer page par page et garder l'ancien jusqu'à validation.

## Alternatives rejetées
- CMS externe : service de plus, offre gratuite incertaine.
- Panneau d'administration maison : surface d'attaque, entretien.
