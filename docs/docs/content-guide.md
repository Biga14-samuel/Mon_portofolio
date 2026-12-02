# Guide de contenu — Portfolio

> Version 1.0 · 26 octobre 2026. Positionnement, ton, gabarits, règles de vérité et de confidentialité. **Règle d'or : un portfolio de sécurité ne ment pas.** Chaque affirmation a une preuve. L'agent n'invente aucun fait : il écrit `[À CONFIRMER]` et demande.

## 1. Positionnement (proposition — ADR 0002, à valider)
- **Intitulé unique** : **Administrateur réseau & sécurité · SOC analyst junior**.
- **Phrase d'accroche** (1 phrase) : « Je conçois, sécurise et supervise des réseaux : déploiement SIEM, détection, réponse aux incidents. »
- **Ce que tu cherches** : « Disponible — stage, emploi junior, mission IT ou cybersécurité » (avec date de mise à jour).
- **Pourquoi cet intitulé** : le projet à la une est un SOC, la formation est « Réseaux et Sécurité », les balises du site le disent déjà. « Administrateur systèmes Linux / Windows » ne correspond qu'à une partie du profil.
- **Où l'appliquer** : titre de page, hero, description, Open Graph, Twitter, pied de page, CV, LinkedIn.

| Élément | Proposition | Longueur |
|---|---|---|
| Titre de page | Samnick Biga Raoul Aubin \| Administrateur réseau & sécurité | ≤ 60 |
| Description | Administrateur réseau et sécurité, SOC analyst junior à Yaoundé. Déploiement SIEM, détection, durcissement : projets documentés et CV. | ≤ 155 |
| Sous-titre du hero | Administrateur réseau & sécurité · SOC analyst junior | — |

## 2. Ton
Direct, factuel, sobre. Verbes d'action au passé ou au présent (« j'ai déployé », « je supervise »). Une idée par phrase. Pas d'adjectifs creux (« passionné », « rigoureux ») **sans preuve à côté**. Pas de jargon inutile ; le sigle est expliqué à sa première occurrence.

| Avant (sans preuve) | Après (avec preuve) |
|---|---|
| « Rigueur d'analyse, sens pratique » | « Chaque projet est documenté : architecture, étapes, difficultés (voir l'étude de cas SOC). » |
| « Maîtrise du SIEM » | « Déploiement de Wazuh sur 5 machines virtuelles, 4 scénarios d'attaque détectés (étude de cas). » |
| « Ils m'ont fait confiance » + 7 logos | « Où j'ai travaillé et appris » + logos légendés (stage, année) |

## 3. Registre des faits
Tout fait affiché est dans ce tableau, avec sa source. L'agent ne publie rien qui n'y figure pas.
| Fait affiché | Valeur | Source (document, lien, pièce) | Vérifié le | Par |
|---|---|---|---|---|
| Nombre de VMs du SOC | 5 | [À COMPLÉTER] | | |
| Nombre de phases | 9 | [À COMPLÉTER] | | |
| Nombre de scénarios d'attaque | 4 | [À COMPLÉTER] | | |
| Coût | 0 FCFA (outils open source) | [À COMPLÉTER] | | |
| Diplôme et mention | [À COMPLÉTER : intitulé exact] | Attestation | | |
| Stage / expérience | [À COMPLÉTER] | | | |
| Certifications obtenues | [À COMPLÉTER] | Lien de vérification | | |

## 4. Gabarit d'une étude de cas (6 sections)
1. **Contexte et objectif** — 2 à 3 phrases : quel problème, dans quel cadre, pour qui.
2. **Outils et technologies** — badges courts (uniquement ce qui a réellement été utilisé).
3. **Étapes clés** — puces, pas un tutoriel.
4. **Résultat** — 1 à 3 captures **masquées**, chiffres sourcés, schéma d'architecture.
5. **Difficulté rencontrée et solution** — un vrai problème, comment tu l'as résolu.
6. **Enseignements** — ce que tu referais autrement.
Plus : **résumé en 2 phrases** (résultat d'abord), **ce que j'ai fait moi-même** (si travail d'équipe), PDF condensé de 1 à 2 pages (facultatif, pas le rapport de 15 à 20 pages).

## 5. Masquer avant de publier (liste de contrôle)
- [ ] Adresses IP publiques réelles
- [ ] Mots de passe, jetons, clés d'API, clés privées, certificats
- [ ] Noms d'hôtes internes, domaines internes, noms d'utilisateurs réels
- [ ] Prompts `sudo`, historiques de commandes contenant des secrets
- [ ] Noms de collègues, de clients, d'employés (sauf accord)
- [ ] Informations confidentielles d'un employeur ou d'un client : **accord écrit** avant publication
- [ ] Métadonnées des images et des PDF (auteur, chemin, appareil)
**Attaques décrites** : toujours sur un **laboratoire personnel** ; l'écrire en toutes lettres. Aucune procédure d'attaque réutilisable contre des systèmes tiers.

## 6. Projets à publier (feuille de route des réalisations)
La feuille de route recommande **15 à 20 vitrines** détaillées, pas 50. Regrouper les travaux proches. Publier **seulement ce qui est réellement réalisé et documenté**.
| Domaine | Candidats (à regrouper) | Priorité |
|---|---|---|
| Cybersécurité / SOC | SOC open-source (Wazuh, MISP, IRIS, Shuffle), Snort IDS, pfSense (IPS, pare-feu), audit d'une entreprise fictive, forensics, mini PKI + nginx | **Haute** |
| Réseaux | Routage statique/dynamique (OSPF), VLAN Mikrotik, VPN IPsec site à site, NAT/PAT + ACL, Wireshark, campus avec redondance | **Haute** |
| Systèmes / cloud | Active Directory (laboratoire), Ansible, Terraform, Zabbix, AWS, scripts d'automatisation | Moyenne |
| Développement | Trakolis (application de suivi de colis), ce portfolio | Moyenne |
| À garder dans le CV, pas en vitrine | Électronique, business plan, logo, affiche | Basse |
Pour chaque projet : un fichier `content/projects/<slug>.fr.md` et `.en.md`.

## 7. Section de confiance
- Titre : « Où j'ai travaillé et appris ».
- Chaque entrée : **nom visible**, **nature** (stage, formation, projet), **année**, lien vers le projet ou le parcours.
- **Logo affiché seulement avec autorisation** (`organizations.permission_status = granted`). Sans autorisation : le nom en texte.
- Pas de témoignage sans accord écrit de la personne ; nom, fonction et date réels.

## 8. CV public
- Format PDF, FR et EN, nom de fichier explicite (`CV-Samnick-Biga-Raoul-Aubin-FR.pdf`).
- **Sans date ni lieu de naissance, sans adresse personnelle** (inutile et expose à l'usurpation d'identité). Email professionnel et liens (LinkedIn, GitHub, portfolio) suffisent.
- Métadonnées nettoyées (auteur, chemin d'origine).
- Cohérent avec le site : mêmes intitulé, dates, diplôme, certifications.
- Mis à jour à chaque changement de situation ; date de version dans le nom ou le pied de page.

## 9. Certifications et diplômes
Seulement ce qui est **obtenu**. Diplôme : intitulé, établissement et mention **exacts** (copie de l'attestation). Certification : émetteur, date, **lien de vérification**. « En cours » est permis s'il est écrit « en préparation » avec la date visée.

## 10. Version anglaise
Traduire après validation du français. Vocabulaire : *Network & Security Administrator*, *Junior SOC Analyst*. Garder les mêmes faits et les mêmes sources. Les chiffres, noms d'outils et noms propres ne changent pas. Éviter la traduction mot à mot (« Je conçois » → « I design, secure and monitor… »). Relecture par une personne compétente si possible.

## 11. Titres, descriptions, images
Titre ≤ 60 caractères, description ≤ 155. Images : `alt` sobre et factuel (« Schéma d'architecture du SOC : cinq machines virtuelles… »). Image de partage 1200×630 par projet important.

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Version initiale |
