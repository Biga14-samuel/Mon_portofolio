# /revue-securite

Description : revue de sécurité du code modifié avant de fusionner.

1. Liste les fichiers modifiés depuis `main`.
2. Lance Semgrep en local sur ces fichiers ; montre le résultat. Lance aussi `npm audit` et `pip-audit` si des dépendances ont changé.
3. Vérifie et réponds oui / non / à vérifier :
   - Entrées validées (Pydantic, taille maximale) ? Requêtes paramétrées ?
   - Formulaire de contact : Turnstile, champ piège, limite de débit, protection contre l'injection d'en-têtes d'email ?
   - CORS en liste blanche, en-têtes de sécurité présents ?
   - Contenu Markdown ou HTML affiché : assaini (XSS) ?
   - Aucun secret ni donnée personnelle dans le code, les logs, `VITE_*` ?
   - Réponses d'API limitées aux champs nécessaires ?
4. Rapproche des lignes de `docs/threat-model.md` (T01…) et dis s'il existe un test.
5. **Ne corrige rien sans me demander.** Présente par gravité.
