# Runbook d'exploitation — Portfolio

> Version 1.0 · 26 octobre 2026. **Aucune clé, aucun mot de passe, aucune URL d'administration dans ce fichier public.** Les accès vivent dans ton gestionnaire de mots de passe.

## 1. Déployer
1. Fusionner dans `main` (CI verte).
2. Vérifier le déploiement du front (Vercel) et de l'API (Render).
3. Si migration : sauvegarde d'abord, puis migration lancée **par toi**.
4. Vérifier : accueil FR et EN, une étude de cas, formulaire de contact (envoi réel d'un message de test), `/health`.
5. Mettre à jour `CHANGELOG.md`.

## 2. Retour arrière
Front : redéployer la version précédente depuis le tableau de bord. API : idem. Base : corriger en avant ou restaurer la sauvegarde (jamais d'annulation automatique).

## 3. Mettre à jour le contenu
Modifier les fichiers de `content/` → PR → CI (schéma, liens, accessibilité) → aperçu → fusion → soumission du sitemap si une page a été ajoutée. Mettre à jour la date de disponibilité.

## 4. Sauvegarde et restauration (base)
Export régulier de `contact_messages` ; test de restauration trimestriel sur une base temporaire (vérifier le nombre de lignes, la dernière date) ; noter durée et écarts.
| Date | Sauvegarde | Durée | Résultat |
|---|---|---|---|
| | | | |

## 5. Renouveler un secret
Générer le nouveau → l'ajouter à l'hébergeur → redéployer et vérifier → révoquer l'ancien. Si fuite : **tout révoquer immédiatement**, puis incident. Secrets : base, SMTP, Turnstile, Sentry, jetons GitHub et MCP.

## 6. Incident (fuite, détournement, défiguration)
1. Détecter et confirmer. 2. Contenir : révoquer secrets et sessions, désactiver la fonction touchée (formulaire), remettre le dernier déploiement sain. 3. Évaluer en moins de 24 h : quelles données, combien de personnes. 4. Informer les personnes concernées et l'autorité dans les délais légaux [À CONFIRMER]. 5. Corriger la cause, ajouter un test, mettre à jour `threat-model.md`. 6. Consigner.
| Date | Description | Données | Notification | Correction |
|---|---|---|---|---|
| | | | | |

## 7. API endormie
Symptôme : le formulaire met longtemps à répondre. Attendu : message « Le serveur se réveille » et une relance unique ; l'adresse email reste visible. Une sonde de disponibilité peut limiter le problème (vérifier les limites de l'offre).

## 8. Domaine et DNS
Inventaire des enregistrements ; supprimer ceux qui ne servent plus ; 2FA sur le registre ; vérifier l'expiration du domaine.

## 9. Revue mensuelle
Liens cassés, Lighthouse, dépendances (Dependabot), `free-tiers.md`, secrets, disponibilité affichée, messages reçus non traités.
