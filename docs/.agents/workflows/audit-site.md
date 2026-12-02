# /audit-site

Description : mesurer l'état réel du site avant de modifier quoi que ce soit.

1. Inventorie le dépôt : structure, `package.json` (versions exactes de Vue, Vite, routeur, i18n, CSS), `requirements`/`pyproject` (FastAPI, SQLAlchemy, Pydantic), migrations, workflows CI, fichiers de déploiement (Vercel, GitHub Pages, Render).
2. Remplis `docs/current-state.md` : **ce que tu as vu dans le code, avec le chemin du fichier**. Distingue « observé » et « supposé ».
3. Mesure (outils, pas impressions) : build, tests existants, `npm audit`, `pip-audit`, Lighthouse mobile (performance, accessibilité, SEO, bonnes pratiques), en-têtes de sécurité, taille des bundles et des images.
4. Vérifie dans le HTML **initial** (`view-source` / curl) si le contenu est présent ou rendu seulement par JavaScript.
5. Liste les incohérences de contenu : titre de page, titre du hero, description, Open Graph, texte « Disponible ».
6. Conclus par : top 10 des problèmes classés par impact (recrutement, sécurité, performance), avec la preuve de chacun.
7. **Ne corrige rien.**
