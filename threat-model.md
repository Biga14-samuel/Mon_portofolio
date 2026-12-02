# Modèle de menaces — Portfolio

> Version 1.0 · 26 octobre 2026. Un portfolio de sécurité doit lui-même résister. Dépôt public : on décrit les menaces et les parades, jamais de configuration secrète. Mise à jour à chaque sprint de sécurité (S2, S6, S8).

## Actifs
Boîte email et messages du formulaire · base PostgreSQL · comptes GitHub, Vercel, Render, hébergeur de base, registre de domaine · secrets (SMTP, Turnstile, base) · CV et contenus · réputation du site (détournement, défiguration) · pipeline de déploiement.

## Acteurs
Visiteur anonyme · robot de spam · attaquant opportuniste · fournisseur compromis (paquet npm ou PyPI, service tiers) · **agent IA** (erreur ou injection) · propriétaire (erreur : secret commité, fait inexact).

## Cas d'abus
| ID | Menace (STRIDE) | Actif | Parade | Preuve | Statut |
|---|---|---|---|---|---|
| T01 | **D/S** Spam ou saturation du formulaire | Email, base | Turnstile, champ piège, limite 5/heure/IP (`ip_hash`), taille maximale | Test de rejets et de limite | À faire |
| T02 | **T** Injection d'en-têtes d'email via le formulaire | Email | Nettoyage des retours à la ligne, bibliothèque d'envoi sûre, validation d'email | Test dédié | À faire |
| T03 | **T** Injection SQL | Base | ORM, requêtes paramétrées | Semgrep, test | À faire |
| T04 | **T/I** XSS via contenu Markdown ou champ affiché | Visiteurs | Assainissement du Markdown, CSP stricte, échappement par défaut | Test de payloads, ZAP | À faire |
| T05 | **I** Fuite de champs internes par l'API | Données | `response_model` strict, pas de `SELECT *` exposé | Test des schémas de réponse | À faire |
| T06 | **I** Secret dans le dépôt ou son historique | Secrets | gitleaks (historique complet, pré-commit, CI), rotation, `.env.example` | Rapport gitleaks | À faire |
| T07 | **I** Secret exposé dans le front (`VITE_*`) | Secrets | Contrôle de la liste des variables publiques | Revue + script | À faire |
| T08 | **S/T** CORS trop ouvert, hôtes non filtrés | API | Liste blanche, hôtes de confiance | Test | À faire |
| T09 | **T/E** Dépendance compromise | Tous | Versions fixées, paquets > 14 jours, `npm audit`, `pip-audit`, Dependabot | CI | À faire |
| T10 | **E** Prise de contrôle d'un compte (GitHub, Vercel, Render, base, domaine) | Pipeline | 2FA partout, clés d'accès, jetons à portée limitée | Liste de contrôle | À faire |
| T11 | **T** Détournement de sous-domaine ou DNS orphelin | Réputation | Inventaire DNS, suppression des entrées inutilisées | Revue trimestrielle | À faire |
| T12 | **I** Fuite d'information dans une étude de cas (IP, mots de passe, employeur, client) | Employeur, client | Liste de masquage, accord écrit, relecture | Liste de contrôle de PR | À faire |
| T13 | **I** Données personnelles dans le CV public (naissance, adresse) | Propriétaire | CV sans ces données, métadonnées nettoyées | Revue du PDF | À faire |
| T14 | **T/E** Injection de prompt via l'agent (pages, tickets, docs) | Dépôt, secrets | Règles 13 et 14 d'`AGENTS.md`, lecture seule, confirmation | Revue | À faire |
| T15 | **R** Faux faits publiés (embellissement par l'agent) | Réputation | Règle 2, registre des faits, relecture | Revue de PR | À faire |
| T16 | **D** Backend gratuit endormi ou en panne | Contact | Contenu prérendu, adresse email en repli, message d'attente | Test hors API | À faire |
| T17 | **I** Clickjacking | Visiteurs | `frame-ancestors`, `X-Frame-Options` | Analyse d'en-têtes | À faire |
| T18 | **I** Transfert de données de visiteurs à l'étranger (hébergeurs) | Messages | Données minimales, notice, avis juridique si usage professionnel | Politique de confidentialité | À faire |

## Risques acceptés
Backend gratuit endormi (disponibilité du formulaire non garantie, repli par email). [À COMPLÉTER.]

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Modèle initial |
