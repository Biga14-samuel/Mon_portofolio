# Prompts prêts à coller — Portfolio

> Remplace les `[crochets]`. Suppose `AGENTS.md`, `docs/agent-brief.md` et `docs/current-state.md` dans le dépôt.

## 1. Premier message (une fois, ou après un changement de modèle)
```text
Lis AGENTS.md, puis docs/agent-brief.md en entier, puis docs/README.md et docs/current-state.md.
Tu es l'ingénieur principal et l'éditeur décrits dans le brief. Ne modifie rien.
Réponds comme demandé à la section 14 du brief : résumé en 15 lignes maximum, 5 règles clés, contradictions et trous (cite les fichiers), ce que tu vérifierais en premier dans le dépôt, ce que tu dois savoir avant de commencer.
Sois direct et court. Si tu n'es pas sûr d'un fait, dis-le.
```

## 2. Audit initial
```text
Lance le workflow /audit-site. Ne corrige rien.
Remplis docs/current-state.md (sections 1 et 5) en citant le chemin de chaque fichier. Distingue « observé » et « supposé ».
Mesure : Lighthouse mobile et bureau, en-têtes de sécurité, poids du bundle et des images, HTML initial (le contenu y est-il ?), npm audit, pip-audit.
Conclus par un top 10 des problèmes classés par impact, avec la preuve de chacun.
```

## 3. Intitulé unique (sprint 2)
```text
Applique l'intitulé décidé dans docs/adr/0002-positionnement.md partout : hero, titre de page statique et affiché, description (≤ 155 caractères), Open Graph, Twitter, pied de page, JSON-LD.
Liste d'abord tous les endroits trouvés (fichier et ligne). Propose un plan. N'invente aucun fait : si une information manque, écris [À CONFIRMER].
```

## 4. Contraste et lisibilité
```text
Corrige les problèmes C5, C6, C7 et C12 de docs/current-state.md en suivant docs/design.md : texte du bouton orange en bleu nuit, retrait de la lettrine violette et du mot en filigrane, corps ≥ 16 px, fond de photo cohérent.
Mesure les contrastes avec la vraie couleur du bouton (donne le calcul), vérifie au clavier, à 360 px et en mode mouvement réduit. Petits diffs, plan d'abord.
```

## 5. Section de confiance
```text
Transforme « Ils m'ont fait confiance » en « Où j'ai travaillé et appris » selon docs/ui-ux-design.md § 4.
Pour chaque logo, je te donne : nom, nature de la relation, année, autorisation (oui/non). Sans autorisation, affiche seulement le nom en texte. N'ajoute aucun logo ni aucune légende que je ne t'ai pas donnés.
```

## 6. Nouvelle étude de cas
```text
/nouvelle-etude-de-cas — sujet : [titre].
Mes matériaux : [notes, captures, rapport, liens].
Ce que j'ai fait moi-même : [liste]. Résultat mesurable : [chiffres avec leur source].
Rédige le brouillon FR au gabarit en 6 sections. Marque [À CONFIRMER] tout ce qui manque. Liste les captures à masquer. Ne produis l'EN qu'après ma validation du FR.
```

## 7. Prérendu et SEO
```text
Compare vite-ssg et Nuxt pour ce dépôt (docs/adr/0004-prerendu-seo.md) : effort, risque, impact sur le routeur existant, résultat sur le HTML initial. Fais un prototype jetable sur une branche, mesure, puis recommande. N'applique rien sans mon accord.
Ensuite, avec l'option choisie : métadonnées par page et par langue, JSON-LD, sitemap, robots, 404. Vérifie avec curl que le HTML initial contient le contenu.
```

## 8. Version anglaise
```text
Prépare l'i18n FR/EN selon docs/trd.md § 8 et docs/seo.md : clés, routes /fr et /en, hreflang, sélecteur, CV EN. Aucune chaîne en dur. Script qui détecte les clés manquantes.
Traductions : propose-les, je les valide. Mêmes faits, mêmes sources que le français.
```

## 9. Formulaire de contact
```text
Lis docs/threat-model.md (T01 à T05) et docs/data-inventory.md. Plan d'abord : validation Pydantic avec tailles maximales, Turnstile côté serveur, champ piège, limite de débit sur ip_hash, nettoyage des retours à la ligne, accusé générique, stockage sans IP en clair, rétention 12 mois.
Écris d'abord les tests d'abus (pytest + httpx) qui échouent. Ne lance aucune migration : je la relis et je la lance moi-même. Après le code : Semgrep et montre le résultat.
```

## 10. Relecture de faits (avant publication)
```text
Relis ce contenu : [fichier]. Pour chaque affirmation (chiffre, date, outil, résultat, compétence), indique si elle a une source dans docs/content-guide.md (registre des faits) ou dans mes pièces. Liste ce qui n'a pas de source et propose une reformulation prudente. Vérifie le masquage (IP, mots de passe, noms internes, informations d'employeur). Ne modifie rien.
```

## 11. Revue de sécurité (idéalement par un autre modèle que celui qui a écrit le code)
```text
Tu es un relecteur sécurité sceptique. Relis ce diff : [git diff main... ou fichiers]. Cherche : validation manquante, injection (SQL, en-têtes d'email, XSS), CORS, fuite de champs, secrets ou données personnelles dans le code ou les logs, dépendances douteuses. Rapproche de docs/threat-model.md. Pour chaque point : gravité, preuve, correction proposée. Ne corrige rien.
```

## 12. Si l'agent dérive
```text
Stop. Relis AGENTS.md et la section [N] de docs/agent-brief.md. Dis-moi quelle règle tu as enfreinte, annule ce qui est hors périmètre (liste les fichiers), puis reprends avec un plan.
```
