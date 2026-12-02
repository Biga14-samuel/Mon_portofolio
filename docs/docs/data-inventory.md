# Inventaire des données personnelles — Portfolio

> Version 1.0 · 26 octobre 2026. Source de la politique de confidentialité (`legal/privacy.*.md`). **Toute nouvelle donnée collectée s'ajoute ici avant d'être codée.** Loi camerounaise n° 2024/017 : minimisation, information, durées, droits. Les durées sont des valeurs proposées.

## Données des visiteurs
| Donnée | Finalité | Base | Durée | Accès | Sous-traitants |
|---|---|---|---|---|---|
| Nom, email, message (formulaire) | Répondre à la demande | Consentement / intérêt légitime (réponse) | **12 mois** après traitement | Propriétaire | Hébergeur de l'API, base, email |
| `ip_hash` (IP hachée avec sel) | Limite de débit, anti-spam | Intérêt légitime (sécurité) | Avec le message ; compteurs courts (heures) | Système | API |
| Résultat Turnstile | Anti-robot | Intérêt légitime | Non conservé | — | Cloudflare |
| Mesure d'audience **sans cookie**, agrégée | Comprendre l'usage | Intérêt légitime | Agrégats sans donnée personnelle | Propriétaire | Fournisseur de mesure [à choisir] |
| Compteur de téléchargements du CV (agrégé) | Mesure | Intérêt légitime | Illimitée, sans donnée personnelle | Propriétaire | API |
| Journaux d'accès de l'hébergeur | Sécurité, diagnostic | Intérêt légitime | Selon l'hébergeur [À VÉRIFIER] | Hébergeur | Vercel, Render |

## Données volontairement non collectées
Cookies de suivi, identifiants publicitaires, empreintes de navigateur, comptes visiteurs, adresse IP en clair, téléphone du visiteur.

## Données du propriétaire affichées volontairement
Nom, ville (Yaoundé), email professionnel, liens (LinkedIn, GitHub), parcours professionnel, photo. **Non affichées** : date et lieu de naissance, adresse personnelle, téléphone (sauf choix explicite du propriétaire).

## Sous-traitants
| Service | Données | Localisation | Statut |
|---|---|---|---|
| Vercel | Trafic, journaux | [À VÉRIFIER] | En service |
| Render | API, journaux | [À VÉRIFIER] | En service |
| Hébergeur PostgreSQL | Messages du formulaire | [À VÉRIFIER] | En service |
| Cloudflare (Turnstile, DNS éventuel) | IP, requêtes | [À VÉRIFIER] | À mettre en place |
| Service d'email (SMTP) | Contenu des messages | [À VÉRIFIER] | À confirmer |
| Sentry | Erreurs filtrées | [À VÉRIFIER] | Si adopté |
| Mesure d'audience | Agrégats | [À VÉRIFIER] | À choisir |

## Droits
Information (notice au formulaire), accès, rectification, effacement (sur demande par email, suppression du message), opposition. Procédure : répondre sous un délai raisonnable [À COMPLÉTER].

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
