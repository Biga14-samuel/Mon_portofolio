# Parcours et flux — Portfolio

> Version 1.0 · 26 octobre 2026. Comment visiteur, système et propriétaire avancent. Sections : [`ui-ux-design.md`](ui-ux-design.md). API : [`trd.md`](trd.md). Chaque flux a un cas nominal **et** ses cas d'échec.

## 1. Carte du site
```mermaid
flowchart TD
  H["Accueil"] --> P["Liste des projets"]
  H --> PF["Projet à la une"]
  P --> E["Étude de cas"]
  PF --> E
  E --> E2["Projet suivant"]
  H --> R["Parcours"]
  H --> C["Contact"]
  H --> CV["CV (PDF)"]
  H --> S["Partager"]
  H --> L["Changer de langue"]
  E --> C
```

## 2. Recruteur pressé (30 secondes)
```mermaid
flowchart TD
  A["Arrive via LinkedIn, Google ou CV"] --> B["Hero : intitulé unique, disponibilité, 1 phrase"]
  B --> C{"Ça correspond au poste ?"}
  C -->|"non"| X["Quitte (cible : le moins possible, par clarté)"]
  C -->|"oui"| D["Voir mes projets"]
  D --> E["Carte du projet à la une : résultat en 1 phrase"]
  E --> F{"Convaincu ?"}
  F -->|"oui"| G["Télécharger le CV ou Contacter"]
  F -->|"il veut des preuves"| H["Étude de cas"]
  H --> G
```

## 3. Responsable technique (3 minutes)
Accueil → liste des projets (filtre « Sécurité / SOC ») → étude de cas (contexte, étapes, schéma, résultat, difficulté) → vérification des chiffres (source) → CV ou contact. **Cas d'échec** : chiffre sans source, capture non masquée, schéma illisible → perte de confiance : voir `content-guide.md`.

## 4. Envoi d'un message (séquence)
```mermaid
sequenceDiagram
  actor V as Visiteur
  participant F as Front
  participant A as API FastAPI
  participant D as Base
  participant M as Email
  V->>F: remplit le formulaire (+ Turnstile)
  F->>F: validation locale
  F->>A: POST /api/v1/contact
  alt API endormie
    F-->>V: « Le serveur se réveille, nouvelle tentative… » (une relance automatique)
  end
  A->>A: limite de débit, champ piège, Turnstile, validation, nettoyage des retours à la ligne
  alt rejet (spam, limite, captcha)
    A-->>F: 429 / 400 (codes), sans détail exploitable
  else accepté
    A->>D: enregistre le message (sans IP en clair)
    A->>M: notifie le propriétaire
    A-->>F: 201
    F-->>V: confirmation + toast
  end
```
**Échecs** : email invalide → erreur par champ ; API injoignable → « Écrivez-moi directement » avec l'adresse (en HTML) ; spam → rejet silencieux (champ piège) sans message d'erreur détaillé.

## 5. Téléchargement du CV
```mermaid
flowchart TD
  A["Clic : Télécharger mon CV"] --> B{"Langue du site"}
  B -->|"fr"| C["CV-…-FR.pdf"]
  B -->|"en"| D["CV-…-EN.pdf"]
  C --> E["Téléchargement + toast"]
  D --> E
  E -.->|"si adopté"| F["Compteur agrégé sans donnée personnelle"]
```
**Échec** : fichier absent → message + lien de contact. Le CV public ne contient ni date ni lieu de naissance, ni adresse personnelle.

## 6. Partage
Clic « Partager » → Web Share API (mobile) ou « Copier le lien » + toast (bureau). Aperçu : image Open Graph 1200×630, titre unique, description ≤ 155 caractères.

## 7. Changement de langue
Sélecteur → même page dans l'autre langue (URL `/fr/…` ↔ `/en/…`) ; préférence mémorisée ; `hreflang` réciproque. **Échec** : page sans traduction → renvoyer à l'accueil de l'autre langue avec un message, jamais une page vide.

## 8. Mise à jour du contenu (propriétaire + agent)
```mermaid
flowchart TD
  A["Le propriétaire fournit sources, notes, captures"] --> B["/nouvelle-etude-de-cas : brouillon FR avec [À CONFIRMER]"]
  B --> C["Le propriétaire relit, corrige, valide les faits"]
  C --> D["Version EN après validation du FR"]
  D --> E["Pull request : fichiers content/*.md"]
  E --> F["CI : schéma de contenu, liens, Lighthouse, accessibilité"]
  F -->|"échec"| G["Corriger"]
  F -->|"succès"| H["Aperçu Vercel : relecture visuelle FR et EN"]
  H --> I["Fusion dans main"]
  I --> J["Déploiement + sync + nouvelle soumission du sitemap"]
```

## 9. Cas transversaux
| Situation | Comportement |
|---|---|
| API endormie ou en panne | Tout le contenu reste lisible (prérendu) ; seul le formulaire signale le délai |
| JavaScript désactivé | Contenu et liens de contact visibles ; formulaire remplacé par l'adresse email |
| Hors-ligne | Message ; contenu déjà chargé consultable |
| Page inexistante | 404 avec liens vers accueil, projets, contact |
| Trop de requêtes (429) | Message clair, pas de relance automatique |
| Image de partage absente | Image par défaut |
| Langue du navigateur inconnue | Français par défaut |

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
