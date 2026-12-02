# TRD — Document d'exigences techniques — Portfolio

> Version 1.0 · 26 octobre 2026. **Comment** on améliore le site. Quoi : [`prd.md`](prd.md). État réel : [`current-state.md`](current-state.md). Base : [`backend-schema.md`](backend-schema.md). Ordre de construction : [`implementation-plan.md`](implementation-plan.md).
> Beaucoup de points ci-dessous sont des **cibles** : l'audit (`/audit-site`) dit ce qui existe déjà. Les versions sont à vérifier avec Context7.

## 1. Contraintes
- Budget **0 FCFA** (offres gratuites). Le backend gratuit peut **dormir** : le site doit rester utilisable sans lui.
- Un agent IA écrit le code, le propriétaire relit.
- On **améliore l'existant** (Vue.js, FastAPI, PostgreSQL) : pas de réécriture sans ADR.
- Mobiles d'entrée de gamme, réseau lent.
- Un portfolio de sécurité doit lui-même être irréprochable.

## 2. Architecture cible
```mermaid
flowchart LR
  V["Visiteur"] -->|"HTTPS"| H["Front Vue prérendu - Vercel"]
  H -->|"contenu statique FR/EN dans le HTML"| V
  H -->|"POST /api/v1/contact"| A["API FastAPI - Render"]
  A --> P[("PostgreSQL")]
  A --> M["Email (SMTP)"]
  A -.->|"vérification"| T["Cloudflare Turnstile"]
  C["Dépôt Git : content/*.md et *.yml"] -->|"CI : validation + build"| H
  C -->|"commande sync au déploiement"| P
```
Principe central : **le contenu lisible par un visiteur est dans le HTML initial** (prérendu à la construction). L'API ne sert qu'aux **actions** (contact, mesures minimales) et, si on le garde, à exposer le contenu en lecture. Si l'API est endormie ou en panne, le site reste complet.

## 3. Stack
| Couche | Existant / cible | Remarque |
|---|---|---|
| Front | Vue.js ([version à confirmer]), Vite [à confirmer], TypeScript [à confirmer] | Cible : Vue 3 + Composition API |
| Routage | Vue Router [à confirmer] | Une route par page de projet et par langue |
| i18n | `vue-i18n` [à confirmer] | FR et EN complets |
| Métadonnées | `@unhead/vue` ou équivalent | Titre, description, OG, canonical, `hreflang`, JSON-LD par route |
| Prérendu | **À décider (ADR 0004)** : `vite-ssg` (garde l'existant) ou Nuxt (migration plus lourde) | Critère : contenu dans le HTML initial |
| Styles | [à confirmer : Tailwind ou CSS maison] | Tokens CSS (voir `design.md`) |
| Back | FastAPI [version à confirmer], Pydantic v2, SQLAlchemy 2 + Alembic [à confirmer] | Réponses typées, pas de fuite de champs |
| Base | PostgreSQL [hébergeur à confirmer] | Petit volume |
| Email | SMTP (Brevo ou autre) + Mailpit en local | Domaine authentifié nécessaire pour un envoi fiable |
| Anti-abus | Cloudflare Turnstile + champ piège + limite de débit | |
| Tests | Vitest (front), Playwright (e2e, axe), pytest + httpx (back) | |
| Qualité | ESLint, Prettier, Ruff, mypy [si adopté], Semgrep, CodeQL, gitleaks, Lighthouse CI | |

## 4. Contenu comme code (proposition, ADR 0003)
- Le contenu éditorial (projets, expériences, formation, compétences, textes) vit dans `content/` : **Markdown** avec en-tête YAML, un fichier par projet et par langue (`content/projects/soc-open-source.fr.md`, `.en.md`).
- Un **schéma Pydantic** valide chaque fichier à la CI (titre, slug, dates, tags, sources).
- La commande `sync` charge le contenu dans PostgreSQL au déploiement (si l'API doit l'exposer).
- **Avantages** : historique Git, relecture en PR, l'agent modifie des fichiers lisibles, aucune interface d'administration à sécuriser.
- **Si le site a déjà un contenu géré en base ou un panneau d'administration**, l'audit le dit et on adapte l'ADR avant de migrer.

## 5. Conventions d'API
- REST, JSON, UTF-8, préfixe `/api/v1`. Documentation OpenAPI (désactivée ou protégée en production si l'audit le recommande).
- Dates ISO 8601 UTC. Aucun texte destiné au visiteur dans l'API : **codes d'erreur**, le front traduit.
- **Format d'erreur unique**
```json
{ "error": { "code": "VALIDATION_ERROR", "fields": { "email": "INVALID_EMAIL" }, "requestId": "…" } }
```
- Réponses typées (`response_model`) : **aucun champ interne ne sort**.
- CORS en liste blanche (domaines du site uniquement). Hôtes de confiance configurés.
- Cache : GET publics avec `Cache-Control` court et `ETag` ; POST jamais en cache.

## 6. Endpoints
| Méthode | Chemin | Accès | Notes |
|---|---|---|---|
| GET | `/health` | public | Santé, sans détail |
| GET | `/api/v1/projects`, `/projects/{slug}` | public | Optionnel si le contenu est prérendu ; réponse limitée aux champs publics |
| POST | `/api/v1/contact` | public | Turnstile, champ piège, validation, limite 5/heure/IP ; réponse identique en cas de rejet silencieux |
| POST | `/api/v1/events` | public | **Optionnel** : événements agrégés sans donnée personnelle (CV téléchargé, contact cliqué) |
| GET | `/api/v1/site` | public | Disponibilité (« Disponible » + date), liens |
Aucune route d'écriture authentifiée tant qu'il n'y a pas d'administration (voir ADR 0003).

## 7. Sécurité technique
**En-têtes** (via `vercel.json` ou équivalent) : `Content-Security-Policy` stricte (pas de `unsafe-inline` si possible, nonces ou hachages), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimale, `frame-ancestors 'none'` (ou liste blanche), `Cross-Origin-Opener-Policy`. Valider avec un analyseur d'en-têtes.
**Front** : aucun secret dans `VITE_*` ; contenu Markdown **assaini** avant affichage ; liens externes `rel="noopener noreferrer"`.
**Formulaire de contact** : validation Pydantic (longueurs maximales), Turnstile côté serveur, champ piège, limite de débit, **protection contre l'injection d'en-têtes d'email** (nettoyage des retours à la ligne dans les champs), message stocké sans l'adresse IP en clair, accusé générique.
**Back** : requêtes paramétrées (ORM), `TrustedHostMiddleware`, délais d'expiration, taille de corps limitée, journaux sans donnée personnelle, erreurs sans trace (production).
**Secrets** : variables d'environnement, `.env.example` seulement dans le dépôt, gitleaks en pré-commit et en CI, **vérifier l'historique Git** (un secret ancien reste exposé).
**Dépendances** : versions fixées (lockfile npm, fichier de verrouillage Python), `npm audit`, `pip-audit`, Dependabot, paquets publiés depuis plus de 14 jours.
**DNS et comptes** : 2FA sur GitHub, Vercel, Render, hébergeur de base, registre de domaine ; pas d'enregistrement DNS orphelin (reprise de sous-domaine).

## 8. Front : rendu, performance, i18n
- **Rendu** : pages prérendues (HTML complet), hydratation légère. Accueil et pages de projets statiques.
- **Budgets** : Lighthouse mobile ≥ 90, LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1, JS initial ≤ 170 Ko compressés.
- **Images** : AVIF/WebP, `srcset`, dimensions réservées, chargement différé sauf l'image du LCP (priorité), `social-preview.png` optimisée.
- **Polices** : hébergées dans le projet, sous-ensemble, `font-display: swap`.
- **Animations** : CSS (`transform`, `opacity`), `prefers-reduced-motion` respecté ; pas de bibliothèque lourde pour un effet décoratif.
- **i18n** : routes `/fr/…` et `/en/…`, `hreflang`, langue détectée une fois puis mémorisée, clés de traduction (aucun texte en dur).
- **Mode** : sombre par défaut, clair selon le système ; tokens CSS.

## 9. Observabilité
Logs structurés (sans donnée personnelle), `requestId`, Sentry avec `sendDefaultPii: false` [si adopté], sonde de disponibilité (UptimeRobot ou équivalent), mesure d'audience **sans cookie**.

## 10. CI/CD
**Chaque PR** : lint, typecheck, tests (front + back), build, validation du contenu (schéma), `npm audit`, `pip-audit`, Semgrep, CodeQL, gitleaks, Lighthouse CI (budgets), contrôle des liens (outil de vérification de liens).
**Déploiement** : fusion dans `main` → Vercel (front) et Render (back) ; migration lancée par le propriétaire ; vérification de `/health` et d'un parcours manuel. **Un seul** déploiement officiel du front (désactiver GitHub Pages si Vercel est la référence).

## 11. Tests
| Niveau | Outils | Cible |
|---|---|---|
| Contenu | Schéma Pydantic en CI | Aucun fichier de contenu invalide |
| Unitaires | Vitest, pytest | Logique, validation du formulaire |
| API | pytest + httpx | Rejets (spam, taille, Turnstile), limite de débit, format d'erreur |
| E2E | Playwright | Accueil → projet → contact ; changement de langue ; CV |
| Accessibilité | axe, clavier | Toutes les pages |
| SEO | Contrôle du HTML initial | Titre, description, OG, canonical, `hreflang`, JSON-LD, contenu présent |
| Performance | Lighthouse CI | Budgets |
| Sécurité | Semgrep, ZAP (baseline), analyse d'en-têtes | Aucune alerte haute |

## 12. Sauvegarde
Contenu : Git. Base (messages reçus, si conservés) : export régulier, test de restauration trimestriel ; volume très faible. Procédure : [`runbook.md`](runbook.md).

## 13. Variables d'environnement (noms seulement)
Front : `VITE_API_BASE_URL` (publique), `VITE_TURNSTILE_SITE_KEY` (publique). Back : `DATABASE_URL`, `ALLOWED_ORIGINS`, `TURNSTILE_SECRET_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`, `SENTRY_DSN` [si adopté]. Aucun secret dans `VITE_*`. `.env.example` sans valeur.

## 14. Décisions ouvertes
1. Prérendu : `vite-ssg` ou Nuxt (ADR 0004, après l'audit).
2. Contenu dans le dépôt ou en base (ADR 0003).
3. Existence d'un panneau d'administration (l'audit).
4. Hébergeur de la base et du backend (l'audit).
5. Outil de mesure d'audience sans cookie.

## Annexe — Codes d'erreur
| Code | HTTP | Sens |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Champ invalide (voir `fields`) |
| `CAPTCHA_FAILED` | 400 | Turnstile refusé |
| `NOT_FOUND` | 404 | Ressource absente |
| `PAYLOAD_TOO_LARGE` | 413 | Corps trop grand |
| `RATE_LIMITED` | 429 | Trop de requêtes |
| `INTERNAL_ERROR` | 500 | Erreur serveur (aucun détail) |

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
