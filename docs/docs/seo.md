# SEO et partage — Portfolio

> Version 1.0 · 26 octobre 2026. Objectif honnête : être **trouvé par ton nom** et bien présenté quand le lien est partagé. Pas de promesse de classement sur des mots-clés génériques. Le contenu doit être **présent dans le HTML initial** (voir [`current-state.md`](current-state.md) C3).

## 1. Déjà en place (observé)
Canonical, `robots` index/follow, Open Graph complet, image 1200×630 avec `alt`, carte Twitter `summary_large_image`, vérification Google (Search Console), thème de couleur. **À conserver.**

## 2. À corriger ou ajouter
| # | Sujet | Action | Critère |
|---|---|---|---|
| 1 | Titre unique | Même titre statique et affiché ; un seul intitulé (ADR 0002) | Identique en HTML initial et après chargement |
| 2 | Description | ≤ 155 caractères | Non coupée dans les résultats |
| 3 | Contenu dans le HTML | Prérendu (ADR 0004) | `view-source` contient le texte |
| 4 | Métadonnées par page | Titre, description, canonical, OG par route et par langue | Uniques |
| 5 | Langues | `hreflang` `fr` et `en` + `x-default` ; `og:locale` et `og:locale:alternate` | Réciproques |
| 6 | Données structurées | JSON-LD `Person` (accueil), `WebSite`, `CreativeWork` ou `Article` (études de cas) | Valides dans l'outil de test |
| 7 | Plan du site | `sitemap.xml` (toutes les pages, deux langues), `robots.txt` référençant le sitemap | Soumis dans la Search Console |
| 8 | Sections par ancre | Les `#competences` ne sont pas des pages indexables : créer de vraies routes pour les projets et le parcours | Une URL par projet |
| 9 | Images | `alt`, AVIF/WebP, dimensions, `social-preview` par projet important | LCP ≤ 2,5 s |
| 10 | Liens | Texte explicite (« lire l'étude de cas SOC »), pas « cliquez ici » ; liens internes entre projets | Aucun lien cassé |
| 11 | 404 | Vraie page 404 (statut 404) | Statut correct |
| 12 | Vitesse | Core Web Vitals dans les budgets | Lighthouse mobile ≥ 90 |

## 3. Modèles
**Accueil (FR)** — titre : `Samnick Biga Raoul Aubin | Administrateur réseau & sécurité` ; description : `Administrateur réseau et sécurité, SOC analyst junior à Yaoundé. Déploiement SIEM, détection, durcissement : projets documentés et CV.`
**Étude de cas** — titre : `SOC open-source avec Wazuh : architecture et scénarios | S. B. R. Aubin` (≤ 60) ; description : une phrase de résultat + l'objet (≤ 155).
**JSON-LD `Person` (squelette)**
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Samnick Biga Raoul Aubin",
  "jobTitle": "Administrateur réseau & sécurité",
  "url": "https://raoulbiga-phi.vercel.app/",
  "sameAs": ["[URL LinkedIn]", "[URL GitHub]"],
  "knowsAbout": ["Réseaux", "Cybersécurité", "SIEM", "Linux"]
}
```
N'ajouter ni téléphone ni adresse personnelle.

## 4. Mots-clés (honnêtes)
Ton nom complet (priorité), « administrateur réseau et sécurité », « SOC analyst junior », « Yaoundé / Cameroun » **si c'est vrai pour tes recherches d'emploi**, noms d'outils réellement utilisés (Wazuh, Suricata, pfSense…). Pas de bourrage de mots-clés, pas de texte caché.

## 5. Visibilité hors du site
Lien vers le portfolio sur LinkedIn (titre et section « À propos »), GitHub (profil et README), CV, signature d'email. Chaque étude de cas partagée sur LinkedIn avec l'image de partage.

## 6. Contrôles (à chaque version)
- [ ] `curl` de chaque page : titre, description, canonical, contenu, JSON-LD présents
- [ ] Outil de test des données structurées sans erreur
- [ ] Outil d'inspection de l'URL dans la Search Console : page indexable
- [ ] Aperçu de partage vérifié (LinkedIn, WhatsApp, X)
- [ ] Sitemap resoumis après un changement important

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
