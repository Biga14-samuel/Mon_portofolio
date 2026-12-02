# Contraintes des offres gratuites (Budget zéro)

| Service | Usage | Limite principale | Impact & Mitigation |
|---|---|---|---|
| **Vercel (Hobby)** | Hébergement Frontend | Usage non commercial, bande passante limitée | Optimiser les images (AVIF/WebP) et le bundle JS (≤ 170 Ko). |
| **Render (Free)** | API FastAPI | Mise en veille après ~15 min d'inactivité (cold start ~30-50 s) | Afficher un état de chargement clair sur le formulaire de contact. |
| **PostgreSQL (Free)** | Base de données | Stockage limité, expiration possible selon hébergeur | Ne stocker que le strict nécessaire ; sauvegardes régulières. |
| **GitHub** | Dépôt & CI | Minutes Actions limitées sur dépôts privés (illimité en public) | Désactiver le déploiement redondant GitHub Pages. |
