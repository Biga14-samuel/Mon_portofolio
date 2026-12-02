# ADR-0001 : Stack cible pour la restructuration du portfolio

- **Statut** : Accepté
- **Date** : 2026-12-01
- **Décideur(s)** : Samnick Biga Raoul Aubin

## Contexte
L'audit (`current-state.md` v1.0) montre que le front actuel (Vue 3.5 + Vite 8 en JavaScript pur, sans prérendu) génère une page HTML initiale vide de contenu. De plus, l'hébergement du backend sur Render (offre gratuite) entraîne une mise en veille (cold start) après inactivité.
Contraintes : budget zéro (Vercel + Neon), ~10 h/semaine, objectif emploi/stage immédiat, Lighthouse mobile ≥ 90, LCP ≤ 2,5 s.

## Décision
Adopter une architecture unifiée **100 % Vercel + Neon** :
- **Frontend & API** : **Next.js (App Router, TypeScript, Tailwind CSS)** déployé sur **Vercel** (SSG pour les pages statiques, Route Handlers pour l'API).
- **Contenu éditorial** : fichiers structurés (`content/` en Markdown/YAML FR et EN) validés par **Zod** au build (0 requête SQL pour afficher les projets, compétences et parcours).
- **Base de données** : **Neon (PostgreSQL serverless)** pour les données dynamiques (formulaire de contact), supprimant tout cold start de serveur Render.

## Conséquences
- **Positives** : HTML initial complet (SEO/OpenGraph), zéro serveur Render qui dort, un seul déploiement Vercel, contenu versionné dans Git.
- **Négatives** : migration des écrans existants vers Next.js à mener par petits lots.
- **Actions de suivi** : initialiser `frontend-next/`, configurer i18n FR/EN, schéma Neon et formulaire de contact sécurisé.
