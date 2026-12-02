# Plan d'amélioration du portfolio

> Version 1.0 · 26 octobre 2026 (lundi). Calendrier et séances. L'ordre technique détaillé est dans [`implementation-plan.md`](implementation-plan.md). Hypothèse : **10 h par semaine** (2 h par jour, du lundi au vendredi), un agent IA écrit, le propriétaire relit. Étiquettes : `[TOI]` (tu écris ou relis ligne par ligne, ou tu fournis les faits), `[AGENT]`, `[TOI+AGENT]`.

## 1. Pourquoi cet ordre
Le site affiche « Disponible : stage, emploi junior, mission IT ou cybersécurité ». **C'est l'outil de candidature le plus urgent.** Ordre : *comprendre l'état réel → corriger ce qui fait fuir un recruteur → ajouter des preuves → rendre trouvable → ouvrir à l'anglais → sécuriser → mesurer.*

## 2. Calendrier (si le portfolio est travaillé seul)
| Sprint | Semaine | Dates | Objectif | Mise en ligne |
|---|---|---|---|---|
| 1 | S1 | 26–30 oct. 2026 | Audit et décisions | — |
| 2 | S2 | 2–6 nov. | Corrections rapides | **Vendredi 6 nov.** |
| 3 | S3 | 9–13 nov. | Deux études de cas + gabarit | **Vendredi 13 nov.** |
| 4 | S4 | 16–20 nov. | Prérendu et SEO technique | **Vendredi 20 nov.** |
| 5 | S5 | 23–27 nov. | Version anglaise | **Vendredi 27 nov.** |
| 6 | S6 | 30 nov.–4 déc. | Formulaire de contact et sécurité | **Vendredi 4 déc.** |
| 7 | S7 | 7–11 déc. | Quatre études de cas de plus | **Vendredi 11 déc.** |
| 8 | S8 | 14–18 déc. | Performance, accessibilité, mesure, finitions | **Vendredi 18 déc.** |

## 3. Cohabitation avec Trakolis
Le plan de Trakolis prévoit une semaine 1 le **19 octobre**. Nous sommes le **26** et le portfolio est plus urgent pour la recherche d'emploi. **Recommandation :**
1. **Portfolio exclusif pendant S1 à S3** (30 h, jusqu'au 13 novembre).
2. **Trakolis S1 démarre le lundi 16 novembre** : tout le calendrier de Trakolis se décale de **4 semaines** (v1.0 le 19 février 2027 au lieu du 22 janvier, par exemple).
3. Ensuite, **une séance de 2 h par semaine** pour le portfolio (sprints 4 à 8, chacun étalé sur 5 semaines).
Alternative : alterner semaine par semaine. Tu décides ; si tu choisis la recommandation, dis-le et je décale les dates de Trakolis.

## 4. Sprint 1 — Audit et décisions (S1, 26–30 octobre)
| Jour | Séance de 2 h |
|---|---|
| Lun | `[AGENT]` `/audit-site` partie code : structure, versions, routes, appels API, workflows de déploiement. Remplit `current-state.md` § 1 et § 5 (code), avec chemins de fichiers. |
| Mar | `[AGENT]` Mesures : Lighthouse mobile et bureau, en-têtes de sécurité, poids des bundles et images, HTML initial (`view-source`), `npm audit`, `pip-audit`. `[TOI]` relis les chiffres. |
| Mer | `[TOI]` **Faits** : sources des chiffres affichés (5 VMs, 9 phases, 4 scénarios), liste des logos avec autorisation, certifications obtenues, contenu du CV public. |
| Jeu | `[TOI+AGENT]` Décisions : intitulé unique (ADR 0002), contenu dans le dépôt (ADR 0003), prérendu (ADR 0004), top 10 des problèmes avec preuves ; mise à jour de ce plan. |
| Ven | `[TOI]` Sécurité de base : `gitleaks` sur **tout l'historique Git**, 2FA sur GitHub / Vercel / Render / hébergeur de base, un seul hébergement officiel du front, protection de `main`, CI de base. |
**Gate S1** : `current-state.md` complété (v1.0), top 10 validé, ADR 0002 décidé, aucun secret dans l'historique (ou rotation faite).

## 5. Sprint 2 — Corrections rapides (S2, 2–6 novembre)
| Jour | Séance de 2 h |
|---|---|
| Lun | `[TOI+AGENT]` **Un intitulé unique** : hero, titre de page, description (≤ 155 caractères), Open Graph, Twitter, pied de page, CV. |
| Mar | `[AGENT]` Design : texte du bouton orange en bleu nuit (contraste), retirer la lettrine violette et le mot en filigrane, corps ≥ 16 px (puces, badges), fond de la photo cohérent, jetons CSS. |
| Mer | `[TOI]` Section « confiance » : légender chaque logo (nature, année), **retirer** ceux sans autorisation, renommer la section (« Où j'ai travaillé et appris »). |
| Jeu | `[AGENT]` Accessibilité et performance rapides : `alt`, lien d'évitement, focus visible, photo et `social-preview.png` en AVIF/WebP optimisés, polices, chargement différé. |
| Ven | `[TOI+AGENT]` En-têtes de sécurité (`vercel.json`), CORS en liste blanche, vérification du formulaire existant, déploiement, `CHANGELOG`, vérification visuelle FR sur téléphone. |
**Gate S2** : mêmes mots partout, contrastes conformes, Lighthouse accessibilité ≥ 95, en-têtes en place.

## 6. Sprint 3 — Preuves (S3, 9–13 novembre)
| Jour | Séance de 2 h |
|---|---|
| Lun | `[TOI+AGENT]` Gabarit d'étude de cas + schéma de contenu validé en CI (ADR 0003) ; page de projet. |
| Mar–Mer | `[TOI+AGENT]` Étude de cas 1 : **SOC open-source** (`/nouvelle-etude-de-cas`) : sources, schéma d'architecture, captures masquées, chiffres sourcés, difficulté et solution. |
| Jeu | `[TOI+AGENT]` Étude de cas 2 : le projet le plus solide parmi AD lab, VPN IPsec site à site, routage OSPF. |
| Ven | `[TOI]` Relecture des faits ligne par ligne, contrôle du masquage, PR, déploiement, post LinkedIn. |
**Gate S3** : 2 études de cas publiées, aucune information sensible, chaque chiffre avec une source.

## 7. Sprints 4 à 8 (résumé)
| Sprint | Contenu | Livrables | Gate |
|---|---|---|---|
| 4 — Prérendu et SEO | Prérendu (ADR 0004), métadonnées par page, JSON-LD `Person`, sitemap, robots, Search Console, 404 | Contenu dans le HTML initial | `view-source` contient le contenu ; Lighthouse SEO ≥ 95 |
| 5 — Anglais | i18n complète, contenu EN validé, `hreflang`, CV EN, sélecteur | Site FR/EN | Aucune chaîne non traduite |
| 6 — Contact et sécurité | Formulaire (Turnstile, champ piège, limite, validation, email, stockage, rétention), notice de confidentialité, tests | Contact fiable | Tests d'abus verts, Semgrep propre |
| 7 — Plus de preuves | 4 études de cas, page « Parcours », certifications vérifiables | ≥ 6 projets | Faits relus |
| 8 — Qualité | Performance, accessibilité, mesure sans cookie, Lighthouse CI, test à 3 personnes, finitions | Site mesuré | Budgets tenus, test d'utilisabilité fait |

## 8. Rituels
- **Chaque séance** : `/seance-debut`, `/seance-fin` ; un diff relu avant chaque commit ; jamais de fait sans source.
- **Chaque vendredi** : déploiement, Lighthouse, journal des erreurs de l'agent.
- **Chaque mois** : vérification des liens, des offres gratuites (`free-tiers.md`), des dépendances, de la disponibilité affichée (« Disponible » à jour).
- **Candidatures** : hors de ces 10 h ; chaque amélioration publiée se partage sur LinkedIn.

## 9. Définition de terminé (une modification)
Build et tests verts · FR et EN · contrastes ≥ 4,5:1, corps ≥ 16 px · `alt` et clavier · `prefers-reduced-motion` · budgets de performance · métadonnées SEO · **aucun fait inventé** · captures masquées · documentation à jour · diff relu.

## 10. Risques
| Risque | Parade |
|---|---|
| L'agent embellit ou invente des faits | Règle 2 d'`AGENTS.md`, registre des faits, relecture par le propriétaire |
| Fuite d'information d'un employeur ou d'un client | Accord préalable, masquage, relecture |
| Casser un site déjà en ligne | Petites PR, aperçu Vercel, retour arrière par redéploiement |
| Prérendu qui complique le projet | ADR 0004 : mesurer avant de décider, option la plus simple d'abord |
| Temps | Marges, ordre de coupe : S8 puis S7 en premier |
| Backend gratuit endormi | Le site ne dépend pas de lui pour le contenu |

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
