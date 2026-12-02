# Système de design — Portfolio

> Version 1.0 · 26 octobre 2026. Règles transversales : couleurs, typographie, composants, états, accessibilité. Les sections et écrans sont dans [`ui-ux-design.md`](ui-ux-design.md).
> **Les valeurs ci-dessous marquées « approximatif » viennent de la capture d'écran, pas du code.** L'audit doit les remplacer par les valeurs réelles du CSS avant de figer quoi que ce soit.

## 1. Principes
1. **Un seul accent** (l'orange). Pas de violet décoratif, pas de jaune concurrent.
2. **Lisibilité d'abord** : corps ≥ 16 px, contrastes ≥ 4,5:1, interligne 1,5.
3. **Preuves avant décoration** : chaque effet doit servir la lecture, jamais la gêner.
4. **Sobre et professionnel** : le public est technique et recruteur.
5. **Mobile d'abord** (360 px).

## 2. Couleurs
| Rôle | Valeur | Statut |
|---|---|---|
| Fond | `#0B1020` | approximatif (bleu nuit) |
| Carte | `#141B2D` | approximatif |
| Texte | `#F2F5FA` | proposition (17,3:1 sur le fond) |
| Texte secondaire | `#9AA3B5` | approximatif (6,1 à 6,8:1) |
| Accent (orange) | `#E95420` | **observé** (`theme-color`) |
| Accent clair (survol) | `#FF7A45` | approximatif |
| Texte sur accent | `#0B1020` (bleu nuit) | proposition |
| Violet de la lettrine | `#8B5CF6` | approximatif : **à retirer** (4,5:1 seulement, hors palette) |
| Jaune de la photo | `#FFD000` | approximatif : **à remplacer** |

**Contrastes calculés (formule WCAG)**
| Couple | Ratio | Verdict |
|---|---|---|
| Orange `#E95420` sur le fond | 5,2:1 | OK (texte) |
| **Blanc sur orange `#E95420`** | **3,65:1** | **Échec** (petit texte) |
| Blanc sur orange clair `#FF7A45` | 2,6:1 | **Échec** |
| **Bleu nuit sur orange `#E95420`** | **5,2:1** | **OK** |
| Bleu nuit sur orange clair `#FF7A45` | 7,3:1 | OK |
| Gris `#8A93A6` sur le fond | 6,1:1 | OK |
**Règle : le texte d'un bouton orange est bleu nuit, jamais blanc.** À revérifier avec la vraie couleur du bouton.

```css
:root {                         /* sombre par défaut */
  --bg: #0B1020;  --surface: #141B2D;  --border: #232C45;
  --text: #F2F5FA; --muted: #9AA3B5;
  --accent: #E95420; --accent-hover: #FF7A45; --on-accent: #0B1020;
  --ring: #FF7A45;
  --success: #4ADE80; --warning: #FBBF24; --danger: #F87171;
}
@media (prefers-color-scheme: light) {
  :root {
    --bg: #F7F9FC; --surface: #FFFFFF; --border: #D5DCE8;
    --text: #0B1020; --muted: #4A5568;
    --accent: #E95420; --accent-hover: #C2410C; --on-accent: #FFFFFF;  /* à re-mesurer */
    --ring: #0B1020;
  }
}
```
Le thème clair est **optionnel** (FR-THEME-01) ; ses valeurs sont à valider par mesure. La bordure des champs doit avoir un contraste ≥ 3:1 avec le fond (jeton `--input-border` à ajouter, comme dans l'autre projet).

## 3. Typographie
- Police actuelle : **à extraire du CSS** (non observable sur la capture).
- Cible : une famille sans empattement lisible, **hébergée dans le projet**, sous-ensemble Latin, `font-display: swap`.
- Corps ≥ 16 px (puces et badges aussi), légendes ≥ 14 px seulement si non essentielles. Titres avec `clamp()`. Interligne 1,5 (texte), 1,2 (titres). Pas de texte en majuscules sur plus d'une ligne : « SAMNICK BIGA RAOUL AUBIN » sur deux lignes est acceptable, pas les paragraphes.

## 4. Espacement, rayons, ombres, grille
Base 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96). Rayons : 12 px (cartes), pleine arrondie (boutons, badges). Ombres : discrètes, jamais colorées. Largeur de contenu 1200 px, texte long 70 caractères. Points de rupture : 360, 768, 1024.

## 5. Composants
| Composant | Règle |
|---|---|
| Bouton principal | Fond `--accent`, texte `--on-accent`, hauteur ≥ 44 px, un seul par écran |
| Bouton secondaire | Contour `--input-border`, texte `--text` |
| Badge « Disponible » | Point vert + texte court + date ; pas de clignotement |
| Carte projet | Titre, une phrase de résultat, 3 badges d'outils, lien ; image optimisée |
| Badge d'outil | Texte, jamais l'icône seule |
| Logo de confiance | Nom visible, légende, `alt` (voir `content-guide.md`) |
| Étude de cas | Gabarit en 6 sections, schéma ou capture masquée, lien PDF |
| Frise d'expérience | Période, rôle, employeur, réalisations vérifiables |
| Formulaire | Labels visibles, erreurs par champ, bouton spécifique (« Envoyer mon message »), confirmation claire |
| Toast | Confirmation d'envoi ; haut de l'écran sur mobile ; `aria-live` |

## 6. États
Chaque liste et chaque formulaire gère : **chargement** (squelette), **vide** (message utile), **erreur** (ce qui s'est passé + « Réessayer »), **succès**. Cas particulier : formulaire de contact quand l'API dort : « Le serveur se réveille, votre message part dans un instant » avec nouvelle tentative automatique unique.

## 7. Mouvement et décor
- CSS `transform` et `opacity` seulement ; `prefers-reduced-motion` respecté.
- Animation de curseur du sous-titre : décorative, **doit s'arrêter** si mouvement réduit ; le texte final doit rester lisible sans JavaScript.
- **Retirer** le mot géant en filigrane (« ÉVOLUER ») ou le rendre quasi invisible ; il gêne la lecture.
- Pas de `backdrop-filter` (poids sur mobile d'entrée de gamme).

## 8. Accessibilité
Contraste conforme, focus visible (`--ring`), ordre de tabulation logique, un seul `h1`, repères (`header`, `main`, `nav`, `footer`), `alt` sur toutes les images, liens explicites (jamais « cliquez ici »), `lang` correct par page, cibles ≥ 44 px, zoom 200 % sans perte.

## 9. Photo
Portrait professionnel, **fond neutre ou lié à la palette** (pas de jaune vif en concurrence avec l'orange), AVIF/WebP, `alt` descriptif sobre, dimensions réservées, chargement prioritaire (image du LCP).

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale (valeurs de la capture marquées « approximatif ») |
