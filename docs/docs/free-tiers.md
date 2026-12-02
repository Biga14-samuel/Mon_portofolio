# Offres gratuites utilisées — Portfolio

> Version 1.0 · 26 octobre 2026. Budget 0 FCFA ; aucun service qui exige une carte bancaire. Les offres changent : remplace chaque `[À VÉRIFIER]` par la page de tarifs du jour. Revue mensuelle.

| Service | Usage | Limites connues | Carte exigée ? | Vérifié le | Plan B |
|---|---|---|---|---|---|
| Vercel (Hobby) | Front | Usage **non commercial** : correct pour un portfolio personnel de recherche d'emploi ; si le site vend des services, relire les conditions [À VÉRIFIER] | [À VÉRIFIER] | | Cloudflare Pages |
| GitHub Pages | Déploiement du front présent dans le dépôt | **À désactiver** si Vercel est la référence | Non | | — |
| Render (gratuit) | API FastAPI | Mise en veille après inactivité, démarrage à froid [À VÉRIFIER] | [À VÉRIFIER] | | Autre hôte gratuit |
| Hébergeur PostgreSQL | Messages | Quotas, mise en veille, suppression d'inactivité [À VÉRIFIER] | [À VÉRIFIER] | | Autre base gratuite |
| GitHub Actions | CI | Minutes gratuites des dépôts publics | Non | | — |
| Cloudflare Turnstile | Anti-robot | [À VÉRIFIER] | Non attendu | | hCaptcha (à vérifier) |
| SMTP (Brevo ou autre) | Email du formulaire | Brevo : 300 emails par jour, expéditeur à vérifier, domaine authentifié recommandé (vérifié en octobre 2026) | Non | | Notification par un autre canal |
| Mesure d'audience sans cookie | Statistiques | [À VÉRIFIER] | [À VÉRIFIER] | | Compteur d'événements maison (`event_counts`) |
| Sentry (si adopté) | Erreurs | [À VÉRIFIER] | [À VÉRIFIER] | | Logs structurés |

## Revue mensuelle
- [ ] Limites changées ? Carte devenue obligatoire ?
- [ ] Base ou API suspendues pour inactivité ?
- [ ] Un seul hébergement du front actif ?
- [ ] Un commit récent pour garder les tâches planifiées actives ?
