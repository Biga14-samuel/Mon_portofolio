# Conception UI/UX — Sections et pages — Portfolio

> Version 1.0 · 26 octobre 2026. Spécifie chaque section : but, contenu, CTA, états, accessibilité. Règles transversales : [`design.md`](design.md). Contenu : [`content-guide.md`](content-guide.md). Parcours : [`app-flow.md`](app-flow.md). Les parties « Actuel » viennent de la capture (voir [`current-state.md`](current-state.md)) ; le reste est à valider par l'audit.

## 1. Principe directeur
**30 secondes pour comprendre, 3 minutes pour être convaincu.** L'ordre de la page suit la décision d'un recruteur : *qui es-tu → que cherches-tu → prouve-le → comment te joindre*.

## 2. Architecture de l'information
| Page | URL FR | URL EN | Rôle |
|---|---|---|---|
| Accueil (sections : accroche, preuves, à propos, projet à la une, compétences, parcours, contact) | `/fr` | `/en` | Convaincre vite |
| Liste des projets | `/fr/projets` | `/en/projects` | Parcourir et filtrer |
| Étude de cas | `/fr/projets/[slug]` | `/en/projects/[slug]` | Prouver |
| Parcours (expérience, formation, certifications) | `/fr/parcours` | `/en/resume` | Vérifier |
| Contact | `/fr/contact` | `/en/contact` | Convertir |
| Confidentialité | `/fr/confidentialite` | `/en/privacy` | Légal |
| 404 | — | — | Rattraper |
Navigation : logo (accueil) à gauche ; Projets · Parcours · Contact ; langue ; thème ; CV. Mobile : menu repliable (c'est un site vitrine, un menu est acceptable ici) ; le bouton « Contact » reste visible.

## 3. Accueil — accroche (hero)
**Actuel** : badge de disponibilité, nom en grand, sous-titre « Administrateur Systèmes Linux / Windows », accroche, trois puces, quatre boutons, photo sur fond jaune.
**Problèmes** : sous-titre différent du reste (C1), quatre boutons de poids égal, puces petites, photo jaune (C6), lettrine et filigrane ailleurs.
**Cible**
```
Bureau                                   Mobile
┌──────────────────────────────────┐    ┌───────────────┐
│ ● Disponible · stage, emploi     │    │ ● Disponible  │
│   junior — mis à jour oct. 2026  │    │  [photo]      │
│ SAMNICK BIGA RAOUL AUBIN         │    │ SAMNICK BIGA  │
│ Administrateur réseau & sécurité │    │ RAOUL AUBIN   │
│ SOC analyst junior               │    │ Administrateur│
│ Je sécurise des réseaux, je      │    │ réseau & sécu.│
│ supervise, je détecte et je      │    │ SOC junior    │
│ documente. (1 phrase)            │    │ 1 phrase      │
│ [Voir mes projets]  ← principal  │    │[Voir projets] │
│ Me contacter · CV · Partager     │    │ Contact · CV  │
│                       [photo]    │    └───────────────┘
└──────────────────────────────────┘
```
- **Un intitulé unique** (ADR 0002) : « Administrateur réseau & sécurité » + « SOC analyst junior ».
- **CTA principal unique** : « Voir mes projets ». Les trois autres sont secondaires (contour).
- Puces : 3 maximum, **16 px**, avec preuve (« SIEM : Wazuh », pas « SIEM » seul).
- Disponibilité : texte court, **date de mise à jour**, géré depuis un fichier de contenu.
- Photo : fond neutre ou lié à la palette, AVIF/WebP, `alt`, priorité de chargement.
- **États** : le texte et les boutons s'affichent d'abord (prérendu) ; l'animation du curseur s'arrête si mouvement réduit.

## 4. « Ils m'ont fait confiance » (preuves)
**Actuel** : 7 logos minuscules sans nom.
**Cible** : section « Parcours et partenaires » **seulement** avec des entrées vérifiées :
| Élément | Règle |
|---|---|
| Logo | ≥ 48 px de haut, net, `alt` = nom de l'organisation |
| Légende | Nature exacte : « Stage — PANESS IT, 2026 », « Formation — IHTM » |
| Lien | Vers la page de projet ou de parcours correspondante |
| Autorisation | Vérifiée (`content-guide.md`), consignée dans `organizations.permission_status` |
Si une autorisation manque : **retirer le logo**, garder le nom en texte. Titre plus honnête que « Ils m'ont fait confiance » : « Où j'ai travaillé et appris ».

## 5. À propos
**Actuel** : titre, phrase d'accroche, paragraphe avec lettrine violette, mot géant en filigrane, trois cartes (Méthode & Rigueur, Adaptabilité & Évolution, Engagement & Collaboration).
**Problèmes** : texte long et général, valeurs sans preuve, lettrine hors palette, filigrane gênant.
**Cible** : ≤ 120 mots ; trois cartes **chacune avec une preuve** (« Méthode & Rigueur — chaque projet documenté, voir [étude de cas] ») ; pas de lettrine violette ni de filigrane.

## 6. Projet à la une
**Actuel** : SOC open-source (cas PANESS IT) ; 5 VMs · 9 phases · 4 scénarios · 0 FCFA ; bouton « Explorer l'architecture & les scénarios d'attaque ».
**Cible**
- Titre + une phrase de résultat ; 4 chiffres **avec source** (page du projet) ; schéma d'architecture lisible (SVG, texte alternatif) ; liste des outils en badges (Wazuh, Suricata, MISP, IRIS, Shuffle… **selon ce qui a réellement été déployé**) ; bouton principal « Lire l'étude de cas ».
- **Mention éthique** : les scénarios d'attaque sont menés sur un laboratoire personnel, jamais sur des systèmes tiers.
- Confidentialité : accord de l'entreprise pour publier ; aucune IP réelle, aucun nom d'hôte interne.

## 7. Liste des projets
Cartes filtrables (domaine, technologie) : domaines de la feuille de route (réseaux, cybersécurité/SOC, systèmes, cloud/DevOps, développement…). **15 à 20 vitrines maximum**, regroupées. Chaque carte : titre, une phrase de résultat, 3 badges, durée ou date. **Vide** : « Aucun projet pour ce filtre » + réinitialiser.

## 8. Étude de cas (gabarit)
```
[Titre]  [badge domaine]  [date]
Résumé en 2 phrases (résultat d'abord)
1 Contexte et objectif            (2–3 phrases)
2 Outils et technologies          (badges)
3 Étapes clés                     (puces, pas un tutoriel)
4 Résultat                        (1–3 captures masquées, chiffres sourcés)
5 Difficulté rencontrée + solution
6 Enseignements
[Schéma d'architecture]  [PDF condensé 1–2 pages]
Projet précédent · suivant
```
Accessibilité : un seul `h1`, schéma avec description, captures avec `alt`. SEO : titre ≤ 60, description ≤ 155, JSON-LD `Article` ou `CreativeWork` (voir [`seo.md`](seo.md)).

## 9. Compétences
Groupées par domaine (Réseaux, Systèmes, Sécurité/SOC, Cloud/DevOps, Développement). **Pas de barres de pourcentage** (non vérifiables). Chaque compétence renvoie à au moins un projet. Niveaux par mots (« pratique en laboratoire », « utilisé en stage »), seulement si vrais.

## 10. Parcours
Frise : expérience, formation, certifications. Diplôme et mention **exacts**. Certifications : **seulement celles obtenues**, avec lien de vérification. Pas de date ni de lieu de naissance.

## 11. Contact
```
┌──────────────────────────────┐
│ Contact                      │
│ Nom *            [__________]│
│ Email *          [__________]│
│ Message *        [          ]│
│ (champ piège caché) (Turnstile)
│ ☐ J'ai lu la notice          │
│ [Envoyer mon message]        │
│ Ou : email · LinkedIn · GitHub│
└──────────────────────────────┘
```
- **États** : chargement (bouton occupé, pas de double envoi) ; succès (message de confirmation + toast + « je réponds sous X jours » si c'est vrai) ; erreur par champ ; **API endormie** : « Le serveur se réveille, nouvelle tentative… » puis une seule relance automatique ; limite de débit : message clair.
- Les canaux alternatifs sont **en HTML**, utilisables sans JavaScript.

## 12. CV et partage
- « Télécharger mon CV » : FR ou EN selon la langue ; libellé indiquant le format et la taille (« CV (PDF, 120 Ko) »). Compteur sans donnée personnelle, si adopté.
- « Partager » : Web Share API ; repli « Copier le lien » avec toast ; l'aperçu (Open Graph) est soigné.

## 13. Pied de page
Copyright, liens (confidentialité, GitHub, LinkedIn), langue, « Dernière mise à jour : date ». Jamais de numéro de téléphone personnel affiché en clair si le propriétaire ne le souhaite pas.

## 14. Responsive
| Largeur | Comportement |
|---|---|
| 360 px | Une colonne ; menu repliable ; hero : photo au-dessus ; cartes empilées ; boutons pleine largeur |
| 768 px | Deux colonnes pour les cartes ; navigation visible |
| 1024 px | Hero en deux colonnes ; grille 3 colonnes pour les projets |

## 15. Microcopy (clés)
| Clé | FR | EN |
|---|---|---|
| `cta.projects` | Voir mes projets | See my projects |
| `cta.contact` | Me contacter | Contact me |
| `cta.cv` | Télécharger mon CV | Download my CV |
| `cta.share` | Partager | Share |
| `cta.send` | Envoyer mon message | Send my message |
| `badge.available` | Disponible — stage, emploi junior, mission | Available — internship, junior role, contract |
| `form.success` | Message envoyé. Merci, je vous réponds rapidement. | Message sent. Thank you, I will reply soon. |
| `form.waking` | Le serveur se réveille, nouvelle tentative… | The server is waking up, retrying… |
| `form.error` | L'envoi a échoué. Réessayez ou écrivez-moi directement. | Sending failed. Try again or write to me directly. |
| `empty.projects` | Aucun projet pour ce filtre. | No project for this filter. |

## 16. Accessibilité (contrôle par page)
- [ ] Clavier complet, focus visible, ordre logique, lien d'évitement « Aller au contenu »
- [ ] Un `h1`, hiérarchie des titres, repères
- [ ] Contrastes ≥ 4,5:1 (texte), 3:1 (éléments d'interface)
- [ ] `alt` sur toutes les images, schémas décrits
- [ ] Corps ≥ 16 px, cibles ≥ 44 px, zoom 200 %
- [ ] `prefers-reduced-motion` : animations arrêtées
- [ ] Formulaire : labels, erreurs liées, `aria-live`
- [ ] `lang` correct (fr / en)

## 17. Validation
Test avec 3 personnes (un recruteur ou RH, un technicien, un proche non technique) sur un vrai téléphone : « Qui est cette personne et que cherche-t-elle ? » (réponse correcte en 30 s), « Trouve une preuve de ses compétences en SIEM » (≤ 3 min), « Envoie-lui un message ». Mesurer réussite, temps, blocages. Consigner dans `current-state.md`.

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
