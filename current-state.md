# État actuel du portfolio (audit)

> Version 1.0 · 2026-12-01. **Ce document est le point de départ de tout le reste.** Il sépare strictement :
> - **Observé / Vérifié dans le dépôt** : vu directement dans les fichiers du dépôt ou sur le site en ligne ;
> - **À mesurer (WSL2)** : commandes à exécuter dans l'environnement WSL2 (`npm audit`, `pip-audit`, `pytest`, Lighthouse).

## 1. Identité technique
| Élément | Valeur | Statut |
|---|---|---|
| URL | https://raoulbiga-phi.vercel.app | Observé |
| Dépôt | `Biga14-samuel/Mon_portofolio` | Donné par le propriétaire |
| Front | Vue.js | Donné ; version, Vite, TypeScript, routeur, i18n, CSS : **à vérifier** |
| Back | FastAPI sur Render | Donné ; version, ORM, migrations : **à vérifier** |
| Base | PostgreSQL | Donné ; hébergeur, schéma réel : **à vérifier** |
| Hébergement du front | Vercel (URL actuelle) ; le dépôt contient aussi un déploiement GitHub Pages | **À clarifier** : un seul hébergement officiel |

## 2. Observé : page d'accueil (capture)
- Badge « Disponible — Stage, emploi junior, mission IT ou cybersécurité ».
- Titre : **SAMNICK BIGA RAOUL AUBIN**. Sous-titre en orange : **« Administrateur Systèmes Linux / Windows »** (animation de curseur).
- Accroche : « Je conçois, sécurise et documente des environnements réseau avec une attention particulière pour la supervision, la détection et la réponse aux incidents. »
- Trois puces : Yaoundé, Cameroun · Réseaux (Cisco, PfSense), Systèmes (Linux/Windows), Sécurité (SIEM, EDR) · Détection, réponse aux incidents et hardening.
- Boutons : « Voir mes projets » (principal), « Me contacter », « Télécharger mon CV », « Partager » ; indicateur « Défiler ».
- Photo en portrait sur **fond jaune vif**, carte aux angles arrondis.
- « ILS M'ONT FAIT CONFIANCE » : **7 petits logos sans nom ni légende**.
- « À propos » : accroche, paragraphe avec lettrine violette, mot géant en filigrane (« ÉVOLUER »), trois cartes : Méthode & Rigueur, Adaptabilité & Évolution, Engagement & Collaboration.
- « Projet à la une » : **Conception & déploiement d'un SOC Open-Source (cas PANESS IT)** ; 5 VMs (VirtualBox NAT) · 9 phases · 4 scénarios · 0 FCFA ; bouton « Explorer l'architecture & les scénarios d'attaque ».
- Style : fond bleu nuit, cartes bleu-gris, accent orange, lettrine violette, photo jaune.

## 3. Observé : balises `<head>`
| Balise | Valeur observée |
|---|---|
| `title` (statique) | « Samnick Biga Raoul Aubin \| Administrateur réseau & sécurité » |
| Titre affiché / `og:title` / `twitter:title` | « SAMNICK BIGA RAOUL AUBIN \| Administrateur réseau & sécurité • SOC Analyst » |
| `description` | « Portfolio de Samnick Biga Raoul Aubin, Administrateur réseau & sécurité, IT Consultant et SOC Analyst Junior au Cameroun. Projets, compétences et parcours cybersécurité. » (environ 170 caractères) |
| `og:description` / `twitter:description` | « …Déploiement d'architectures réseau sécurisées, intégration SIEM/SOC (Wazuh, Suricata), durcissement de systèmes et réponse aux incidents. » |
| `og:image` | `social-preview.png`, 1200×630, avec texte alternatif |
| `twitter:card` | `summary_large_image` |
| `canonical` | `https://raoulbiga-phi.vercel.app/` |
| `robots` | `index,follow` |
| `og:locale` | `fr_FR` (aucune version `en`, aucun `hreflang` observé) |
| `theme-color` | `#E95420` |
| Vérification Google | présente (la Search Console est configurée) |
| Corps de la page | **Le texte de la page n'apparaît pas dans la récupération** : seul le `<head>` est revenu |

## 4. Constats (classés)
| # | Constat | Pourquoi c'est important | Preuve | Action |
|---|---|---|---|---|
| C1 | **Quatre positionnements différents** : « Administrateur Systèmes Linux / Windows » (hero), « Administrateur réseau & sécurité » (titres), « IT Consultant et SOC Analyst Junior » (description), « stage, emploi junior, mission IT ou cybersécurité » (badge) | Un recruteur ne sait pas ce que tu cherches ; les moteurs de recherche non plus | § 2 et 3 | Adopter **un** intitulé (ADR 0002) et l'appliquer partout |
| C2 | **Deux titres de page différents** (statique et affiché) | Aperçus de partage et résultats Google incohérents ; signe d'un titre modifié par JavaScript | § 3 | Un seul titre, présent dans le HTML initial |
| C3 | **Le contenu semble rendu seulement par JavaScript** (rien d'autre que le `<head>` récupéré) | Les robots qui n'exécutent pas JS ne voient pas la page ; indexation plus lente | § 3 ; **à confirmer par `view-source`** | Prérendu (ADR 0004) |
| C4 | **Logos « Ils m'ont fait confiance » sans nom, sans contexte, minuscules** | Affirmation forte non étayée ; autorisation d'usage des logos inconnue ; illisible | § 2 | Légender chaque logo (nature de la relation, année), vérifier les autorisations |
| C5 | **Texte blanc sur le bouton orange** : contraste calculé 3,65:1 avec `#E95420` (2,6:1 avec un orange plus clair) | Sous le seuil WCAG AA de 4,5:1 pour du petit texte | Calcul ; **à mesurer sur la vraie couleur du bouton** | Texte bleu nuit sur orange (5,2:1 à 7,3:1) |
| C6 | **Palette dispersée** : orange, violet (lettrine), jaune (photo) | Image moins professionnelle ; la photo jaune concurrence l'accent orange | § 2 | Un seul accent ; fond de la photo neutre ou lié à la palette |
| C7 | **Texte courant et puces qui semblent petits** (~14 px) | Lisibilité mobile et accessibilité | § 2 (à mesurer) | Corps ≥ 16 px |
| C8 | **Description de 170 caractères environ** | Coupée dans les résultats de recherche | § 3 | 150 à 155 caractères |
| C9 | **Aucune version anglaise observée** | Indispensable pour candidatures hors du Cameroun, bourses, offres à distance | § 3 | Version EN complète |
| C10 | **Un seul projet visible** sur l'accueil | Les preuves manquent ; ta feuille de route en prévoit 15 à 20 | § 2 | Études de cas (`content-guide.md`) |
| C11 | **Hébergement ambigu** (Vercel + déploiement GitHub Pages) | Deux versions du site possibles, risque de contenu périmé | § 1 | Un seul hébergement ; désactiver l'autre |
| C12 | **Mot géant « ÉVOLUER » en filigrane derrière le texte** | Bruit visuel, peut gêner la lecture | § 2 | À supprimer ou à atténuer fortement |
| C13 | **Point positif** : Open Graph et carte Twitter complets, image 1200×630 avec `alt`, canonical, Search Console, thème de couleur | À conserver | § 3 | Compléter (par page, par langue) |

## 5. À vérifier par l'audit (workflow `/audit-site`)
**Code**
- [ ] Versions exactes : Vue, Vite, TypeScript, routeur, i18n, CSS (Tailwind ou autre), animations.
- [ ] Routes existantes (accueil seul ou pages de projets ?) et gestion des titres par route.
- [ ] Où vit le contenu : dans le code, en base via l'API, ou les deux ?
- [ ] Appels du front vers FastAPI : lesquels, avec quelles données ?
- [ ] Backend : versions (FastAPI, Pydantic, SQLAlchemy ou autre), migrations, CORS, validation, limitation de débit, journalisation.
- [ ] Formulaire de contact : existe-t-il ? où part le message ? protégé contre le spam ?
- [ ] Panneau d'administration ou authentification existants ?
- [ ] Workflows CI et déploiement (Vercel, GitHub Pages, Render).
- [ ] Tests existants.
- [ ] Secrets : variables d'environnement, fichiers `.env` committés par erreur (historique Git compris).

**Mesures**
- [ ] Lighthouse mobile et bureau : performance, accessibilité, SEO, bonnes pratiques.
- [ ] En-têtes de sécurité (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`, `Permissions-Policy`).
- [ ] Poids de la page, du bundle JS, des images (photo, `social-preview.png`).
- [ ] HTML initial : le contenu y est-il ?
- [ ] `npm audit`, `pip-audit`, Semgrep.
- [ ] Liens cassés, images sans `alt`, ordre des titres.
- [ ] Temps de réveil du backend (hébergement gratuit) et effet sur le formulaire.

**Contenu**
- [ ] Liste complète des sections et des projets publiés.
- [ ] Source de chaque chiffre affiché (5 VMs, 9 phases, 4 scénarios, 0 FCFA).
- [ ] Autorisation d'afficher chaque logo.
- [ ] Contenu du CV public : date et lieu de naissance, adresse, numéro de téléphone ?
- [ ] Certifications affichées : obtenues, avec lien de vérification ?

## 6. Résultat attendu de l'audit
Un `current-state.md` complété (version 1.0), un **top 10 des problèmes** avec preuves, et une mise à jour de `plan.md` si l'ordre doit changer.

## 7. Audit technique du dépôt (v1.0 — 2026-12-01)
- **Frontend (`frontend/package.json`, `frontend/vite.config.js`)** : Vue `3.5.42`, Vite `8.2.2`, JavaScript pur (`main.js`, pas de TypeScript), pas de `vue-router`, pas de Tailwind CSS, pas de prérendu SSG.
- **Backend (`backend/requirements.txt`, `backend/app/`)** : FastAPI `0.141.1`, Uvicorn `0.52.4`, SQLAlchemy `2.0.52`, Alembic `1.19.1`, `psycopg[binary]` `3.3.5`, `pydantic-settings` `2.15.0`, `slowapi`, `nh3`, `python-jose`, `bcrypt`. Fichiers : `auth.py`, `config.py`, `database.py`, `main.py`, `models.py`, `schemas.py`, `veille.py`.
- **Sécurité & En-têtes (`frontend/index.html`, `vercel.json`)** :
  - `frontend/index.html` contient une CSP en balise `<meta>` avec `'unsafe-inline'` et `'unsafe-eval'`, et charge Google Fonts en externe.
  - `vercel.json` définit `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Permissions-Policy`, mais **pas** `Content-Security-Policy` ni `Strict-Transport-Security`.
- **CI/CD & Hébergement (`.github/workflows/deploy.yml`, `vercel.json`)** : double déploiement actif (GitHub Pages sur `push main` + Vercel).
- **Mesures effectuées (2026-12-04, Windows)** :
  - `npm audit --omit=dev` (`frontend/`) : **2 vulnérabilités `high`** (`source-map-js` 1.0.0–1.2.1, `vite` 8.2.0–8.2.2 ; correctif disponible via `npm audit fix`).
  - `npm run build` (`frontend/`) : **succès en 6,54 s** ; bundle principal `index-tiXK160K.js` = 288,01 kB (**96,97 kB gzip**, sous le budget de 170 Ko).
  - En-têtes HTTP (`curl.exe -sI https://raoulbiga-phi.vercel.app/`) : `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Permissions-Policy` présents ; **aucun en-tête HTTP `Content-Security-Policy`**.
  - HTML initial (`curl.exe -s https://raoulbiga-phi.vercel.app/`) : `<body><div id="app"></div></body>` confirmé (rendu 100 % côté client).
- **Non mesuré sur ce poste** : `pytest` et `pip-audit` (`backend/.venv/Scripts/pytest.exe` pointe vers `C:\Python314\python.exe` introuvable ; WSL2 non installé), Lighthouse mobile/desktop, `gitleaks`.

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version 0.1 : observations de la capture et des balises, constats, liste d'audit |
| 2026-12-01 | Version 1.0 : audit technique du dépôt (stack front/back, CSP, `vercel.json`, CI/CD) |
