# Plan d'implémentation technique — Portfolio

> Version 1.0 · 26 octobre 2026. Ordre **technique** des tranches, livrables et critères d'acceptation. Calendrier : [`plan.md`](plan.md). Quoi : [`prd.md`](prd.md). Comment : [`trd.md`](trd.md). Les chemins de fichiers exacts sont à confirmer par l'audit.

## 1. Principes
1. **Mesurer avant de modifier** (tranche A).
2. **Petites PR** (< 400 lignes) ; un sujet à la fois ; aperçu Vercel avant fusion.
3. **Ne rien casser** : le site est en ligne ; chaque tranche est déployable seule.
4. **Contenu avant technique décorative** : les preuves comptent plus que les effets.
5. **Aucun fait sans source.**
6. **Documents et code ensemble.**

## 2. Dépendances
```mermaid
flowchart TD
  A["A Audit (S1)"] --> B["B Corrections rapides (S2)"]
  A --> C["C Contenu comme code + études de cas (S3)"]
  B --> D["D Prérendu et SEO (S4)"]
  C --> D
  D --> E["E Anglais (S5)"]
  A --> F["F Contact et sécurité (S6)"]
  E --> G["G Plus de preuves (S7)"]
  F --> H["H Qualité et mesure (S8)"]
  G --> H
```

## 3. Tranches

### A — Audit (S1)
- **Livrables** : `current-state.md` v1.0 ; top 10 des problèmes avec preuves ; `commands` d'`AGENTS.md` et du README remplies ; ADR 0002/0003/0004 décidés.
- **Tests** : aucune modification de code ; build et tests existants exécutés (résultats consignés).
- **Acceptation** : chaque constat a un chemin de fichier ou une mesure ; aucun secret dans l'historique.

### B — Corrections rapides (S2)
- **Front** : intitulé unique (hero, balises, pied de page), jetons CSS, bouton orange (texte bleu nuit), suppression de la lettrine violette et du filigrane, corps ≥ 16 px, fond de photo, section de confiance légendée, `alt`, lien d'évitement, focus visible.
- **Assets** : photo et `social-preview.png` en AVIF/WebP/PNG optimisés, `srcset`, dimensions réservées.
- **Déploiement** : `vercel.json` (en-têtes), CORS en liste blanche côté FastAPI, un seul hébergement du front.
- **Tests** : axe sur l'accueil, Lighthouse CI (baseline), contrôle manuel clavier.
- **Acceptation** : mêmes mots dans toutes les balises ; contrastes ≥ 4,5:1 ; Lighthouse accessibilité ≥ 95 ; en-têtes présents.

### C — Contenu comme code + études de cas (S3)
- **Contenu** : dossier `content/` (Markdown + YAML, un fichier par projet et par langue) ; schéma Pydantic ; validation en CI ; commande `sync` (si l'API expose le contenu).
- **Front** : page de projet au gabarit en 6 sections ; liste des projets filtrable ; Markdown assaini.
- **Études de cas** : SOC open-source, puis un second projet.
- **Tests** : validation du schéma (fichiers invalides rejetés), rendu de la page, axe, contrôle des liens.
- **Acceptation** : 2 études de cas ; chaque chiffre a une source ; captures masquées ; aucune information confidentielle.

### D — Prérendu et SEO (S4)
- **Prérendu** : option décidée en ADR 0004 (`vite-ssg` ou Nuxt) ; contenu présent dans le HTML initial.
- **SEO** : titres et descriptions par page, canonical, `hreflang` (préparé), Open Graph par page, JSON-LD `Person` et `CreativeWork`, `sitemap.xml`, `robots.txt`, 404 utile ; soumission à la Search Console.
- **Tests** : script qui télécharge le HTML initial de chaque page et vérifie titre, description, canonical, contenu, JSON-LD.
- **Acceptation** : `view-source` contient le contenu ; Lighthouse SEO ≥ 95 ; sitemap valide.

### E — Anglais (S5)
- **i18n** : clés `vue-i18n`, URLs `/fr` et `/en`, sélecteur, `hreflang` réciproque, CV EN, contenus EN validés par le propriétaire.
- **Tests** : aucune clé manquante (script), e2e de changement de langue, SEO par langue.
- **Acceptation** : parité FR/EN ; aucune chaîne en dur ; relecture EN par une personne compétente si possible.

### F — Contact et sécurité (S6)
- **Back** : `POST /api/v1/contact` (Pydantic, tailles maximales, Turnstile, champ piège, limite 5/heure/IP via `ip_hash`, nettoyage des retours à la ligne, accusé générique) ; table `contact_messages` ; notification email ; rétention 12 mois ; CORS ; hôtes de confiance ; journaux sans donnée personnelle.
- **Front** : formulaire (quatre états, API endormie, notice de confidentialité) ; confirmation.
- **Tests** (pytest + httpx) : rejets (spam, taille, captcha invalide, limite), format d'erreur, injection d'en-têtes d'email neutralisée, aucune donnée personnelle dans les logs ; e2e du formulaire.
- **Acceptation** : menaces T01 à T05 couvertes par un test ; Semgrep et `pip-audit` sans alerte haute ; **relecture ligne par ligne du propriétaire**.

### G — Plus de preuves (S7)
Quatre études de cas, page « Parcours » (expérience, formation exacte, certifications vérifiables), compétences reliées aux projets.
- **Acceptation** : ≥ 6 projets ; chaque compétence liée à un projet ; faits relus.

### H — Qualité et mesure (S8)
Lighthouse CI avec budgets, audit d'accessibilité (clavier, lecteur d'écran, zoom 200 %), mesure d'audience sans cookie, test d'utilisabilité à 3 personnes, finitions, `CHANGELOG`, publication.
- **Acceptation** : budgets tenus ; test d'utilisabilité consigné ; aucune alerte haute.

## 4. Recette d'une tranche
1. `/seance-debut` : lire, proposer un plan. 2. Écrire les tests de règles qui échouent. 3. Implémenter. 4. Lancer build, lint, tests. 5. Vérifier contrastes, clavier, FR/EN, 360 px. 6. Vérifier le contenu (sources, masquage). 7. Mettre à jour les documents. 8. PR, aperçu, fusion, déploiement, `/seance-fin`.

## 5. Branches et commits
`main` protégée, CI obligatoire. Branches `feat/…`, `fix/…`, `content/…`, `docs/…`. Commits Conventional Commits en anglais. Contenu et code dans des PR séparées quand c'est possible.

## 6. Risques techniques
| Risque | Parade | Quand |
|---|---|---|
| Prérendu incompatible avec le routeur actuel | Prototype jetable avant l'ADR | S4 |
| Migration de contenu depuis le code ou la base | Migrer page par page, garder l'ancien jusqu'à validation | S3 |
| Le formulaire actuel envoie ailleurs | Audit d'abord ; remplacer, ne pas dupliquer | S1–S2 |
| Cookies ou CORS qui cassent l'API | Test e2e en déploiement | S2, S6 |
| Backend qui dort | Message et relance unique ; adresse email en repli | S6 |

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
