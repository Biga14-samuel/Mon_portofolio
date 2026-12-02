# PRD — Document d'exigences produit — Portfolio

> Version 1.0 · 26 octobre 2026. **Quoi** et **pourquoi**. Technique : [`trd.md`](trd.md). Sections : [`ui-ux-design.md`](ui-ux-design.md). Parcours : [`app-flow.md`](app-flow.md). Base : [`backend-schema.md`](backend-schema.md). État réel : [`current-state.md`](current-state.md).

## 1. Résumé
Le portfolio de Samnick Biga Raoul Aubin, administrateur réseau et sécurité, SOC analyst junior, existe déjà (Vue.js, FastAPI, PostgreSQL). Cette version l'**améliore** pour qu'il transforme une visite en **entretien, stage, emploi junior ou mission**. Il doit aussi servir de **preuve** : un portfolio de sécurité doit être lui-même sûr, rapide, accessible et documenté.

## 2. Problème
Un recruteur passe environ 30 secondes sur un portfolio. Aujourd'hui :
- le positionnement n'est pas clair (quatre intitulés différents, voir `current-state.md` C1) ;
- les preuves sont insuffisantes (un projet à la une, logos sans contexte) ;
- l'indexation et l'aperçu de partage peuvent être pénalisés (contenu rendu par JavaScript, titres incohérents) ;
- aucune version anglaise pour les candidatures hors du Cameroun.

**Honnêteté** : aucune donnée de visites ni de conversion n'est connue à ce jour. Les objectifs ci-dessous supposent qu'on mesure d'abord (section 7).

## 3. Objectifs et non-objectifs
**Objectifs**
1. Un recruteur comprend **qui tu es, ce que tu cherches et ce que tu sais faire en moins de 30 secondes**.
2. Un responsable technique trouve **des preuves vérifiables** (études de cas, schémas, résultats) en moins de 3 minutes.
3. Le contact est possible en **un clic**, sans friction, sans spam.
4. Le site est **trouvable** (nom propre, mots-clés honnêtes) et son partage est soigné.
5. Le site est une **démonstration de qualité** : Lighthouse ≥ 90, accessibilité 100, en-têtes de sécurité solides, zéro alerte haute.

**Non-objectifs**
Blog à fort volume, boutique, comptes visiteurs, commentaires, publicité, traceurs tiers, refonte complète du front (on améliore l'existant), panneau d'administration public.

## 4. Audiences
| Audience | Ce qu'elle cherche | Ce qui la convainc | Ce qui la fait partir |
|---|---|---|---|
| Recruteur / RH | Un profil clair, disponible | Intitulé unique, disponibilité, 3 projets forts, CV | Page confuse, texte long, lenteur |
| Responsable technique | Compétence réelle | Études de cas avec étapes, difficultés, résultats mesurés | Affirmations sans preuve |
| Jury de master ou de bourse (EN) | Parcours cohérent, niveau | Version anglaise, projets, diplôme | Pas d'anglais |
| Client (mission) | Une personne fiable | Réalisations, contact simple | Contact introuvable |

## 5. Exigences fonctionnelles
Priorité : **M** (doit), **S** (devrait), **C** (pourrait). Chaque ligne a un critère d'acceptation testable.

### 5.1 Positionnement et accueil
| ID | Exigence | P | Critère d'acceptation |
|---|---|---|---|
| FR-HOME-01 | **Un seul intitulé** partout : titre de page, hero, description, Open Graph, CV | M | Identique dans toutes les balises et dans le hero (ADR 0002) |
| FR-HOME-02 | Badge de disponibilité clair et daté | M | Texte court ; date de mise à jour ; modifiable depuis un fichier de contenu |
| FR-HOME-03 | CTA principal unique : « Voir mes projets » ; secondaires : contact, CV, partage | M | Un seul bouton principal par écran |
| FR-HOME-04 | Preuves de confiance **légendées** | M | Chaque logo : nom, nature de la relation, année ; autorisation vérifiée (`content-guide.md`) |
| FR-HOME-05 | Photo professionnelle optimisée | S | AVIF/WebP, `alt`, dimensions réservées, fond cohérent avec la palette |

### 5.2 Contenu
| ID | Exigence | P | Critère d'acceptation |
|---|---|---|---|
| FR-ABOUT-01 | À propos court et factuel | M | ≤ 120 mots, une preuve par affirmation |
| FR-SKILL-01 | Compétences par domaine, liées à des preuves | M | Chaque compétence renvoie à au moins un projet ; pas de barres de pourcentage |
| FR-PROJ-01 | Liste des projets filtrable (domaine, technologie) | M | Au moins 6 projets publiés d'ici le sprint 2 |
| FR-PROJ-02 | **Étude de cas** au gabarit en 6 sections | M | Contexte, outils, étapes, résultat, difficulté + solution, enseignements |
| FR-PROJ-03 | Projet à la une : SOC open-source | M | Architecture, phases, scénarios ; chiffres **sourcés** |
| FR-PROJ-04 | Captures masquées | M | Aucune IP publique, aucun mot de passe, aucune clé, aucune information confidentielle |
| FR-EXP-01 | Expérience et stages | M | Employeur, période, rôle, réalisations vérifiables |
| FR-EDU-01 | Formation | M | Diplôme et mention exacts ; pas d'information inexacte |
| FR-CERT-01 | Certifications | S | **Seulement celles obtenues**, avec lien de vérification |
| FR-WRITE-01 | Articles et write-ups (CTF, labs) | C | v2 ; réutiliser les publications LinkedIn |

### 5.3 Contact, CV, partage
| ID | Exigence | P | Critère d'acceptation |
|---|---|---|---|
| FR-CONT-01 | Formulaire de contact | M | Nom, email, message ; validation ; Turnstile + champ piège ; limite de débit ; confirmation claire (toast + message) |
| FR-CONT-02 | Autres canaux | M | Email, LinkedIn, GitHub visibles sans JavaScript |
| FR-CONT-03 | Notice de confidentialité au formulaire | M | Finalité, durée, droits, lien vers la politique |
| FR-CV-01 | Téléchargement du CV FR et EN | M | PDF sans date ni lieu de naissance, sans adresse personnelle, métadonnées nettoyées |
| FR-SHARE-01 | Partage | S | Web Share API, repli « copier le lien » ; aperçu soigné |

### 5.4 Langue, thème, SEO, légal
| ID | Exigence | P | Critère d'acceptation |
|---|---|---|---|
| FR-I18N-01 | Français et anglais complets | M | Même contenu, URLs distinctes, `hreflang`, sélecteur de langue |
| FR-THEME-01 | Thème | S | Sombre par défaut ; clair si le système le demande ; contrastes AA dans les deux |
| FR-SEO-01 | Contenu présent dans le HTML initial | M | Prérendu ; vérifié par `view-source` |
| FR-SEO-02 | Métadonnées par page et par langue | M | Titre ≤ 60, description ≤ 155, OG, canonical, `hreflang`, données structurées `Person` |
| FR-SEO-03 | Sitemap, robots | M | Valides ; soumis à la Search Console |
| FR-LEG-01 | Politique de confidentialité FR/EN | M | Reflète exactement les données collectées |
| FR-ERR-01 | Page 404 utile | S | Liens vers l'accueil, les projets, le contact |
| FR-STAT-01 | Mesure d'audience sans cookie | S | Visites, pages, téléchargements de CV, clics sur contact ; aucune donnée personnelle |

## 6. Exigences non fonctionnelles
| ID | Domaine | Exigence |
|---|---|---|
| NFR-PERF-01 | Performance | Lighthouse mobile ≥ 90 ; LCP ≤ 2,5 s ; INP ≤ 200 ms ; CLS ≤ 0,1 |
| NFR-PERF-02 | Performance | JS initial ≤ 170 Ko compressés ; images AVIF/WebP en chargement différé |
| NFR-A11Y-01 | Accessibilité | WCAG 2.2 AA ; Lighthouse accessibilité 100 ; clavier ; `prefers-reduced-motion` |
| NFR-SEC-01 | Sécurité | En-têtes de sécurité complets ; CSP ; aucun secret exposé ; zéro alerte haute |
| NFR-PRV-01 | Confidentialité | Aucun traceur tiers ; données du formulaire minimales, conservées 12 mois |
| NFR-AVL-01 | Disponibilité | Le site statique ne dépend pas du backend : si l'API dort, tout le contenu reste lisible |
| NFR-MNT-01 | Maintenabilité | Contenu modifiable sans toucher au code (fichiers de contenu) ; CI verte obligatoire |
| NFR-COST-01 | Budget | 0 FCFA : offres gratuites uniquement |

## 7. Mesure du succès
| Indicateur | Cible | Comment |
|---|---|---|
| Lighthouse mobile (perf / accessibilité / SEO) | ≥ 90 / 100 / ≥ 95 | Lighthouse CI |
| Alertes de sécurité hautes | 0 | Semgrep, CodeQL, `npm audit`, `pip-audit` |
| Note des en-têtes de sécurité | A | Outil d'analyse d'en-têtes (à choisir) |
| Pages indexées | accueil + pages de projets | Search Console |
| Contacts reçus par mois | à fixer après 4 semaines de mesure | Base + mesure d'audience |
| Téléchargements de CV | à fixer après 4 semaines | Compteur sans donnée personnelle |
| Candidatures répondues | suivi personnel | Hors du site |
**Aucune cible de trafic ne sera fixée avant d'avoir 4 semaines de mesure.**

## 8. Hypothèses et contraintes
- Temps : voir [`plan.md`](plan.md). Un agent IA écrit, le propriétaire relit.
- Offres gratuites (voir `free-tiers.md`) : le backend gratuit peut dormir.
- Contenu : le propriétaire est la seule source de vérité des faits.
- Confidentialité des employeurs et clients : à respecter dans chaque étude de cas.

## 9. Livraison
| Sprint | Contenu |
|---|---|
| 1 | Audit, positionnement, corrections rapides |
| 2 | Études de cas, prérendu et SEO |
| 3 | Version anglaise, formulaire de contact durci |
| 4 | Performance, accessibilité, mesure, finitions |
Calendrier détaillé : [`plan.md`](plan.md).

## 10. Questions ouvertes
1. Quel intitulé exact ? (proposition dans l'ADR 0002)
2. Quels logos de la section « confiance » ont une autorisation d'usage ?
3. Quelles certifications ont été **obtenues** ?
4. Le formulaire de contact existe-t-il déjà et où part le message ?
5. Quel hébergement officiel pour le front (Vercel ou GitHub Pages) ?
6. Quelles sections existent après l'accueil (compétences, projets, expérience, contact) ?

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
