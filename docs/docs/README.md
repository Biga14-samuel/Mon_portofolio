# Index de la documentation — Portfolio

| Fichier | À lire quand… |
|---|---|
| [`current-state.md`](current-state.md) | **Toujours en premier** : ce qui est observé et ce qui reste à vérifier |
| [`plan.md`](plan.md) | Début de séance et chaque lundi |
| [`implementation-plan.md`](implementation-plan.md) | Ordre technique des tranches |
| [`prd.md`](prd.md) | Tu te demandes si une fonction est utile |
| [`trd.md`](trd.md) | Tu touches à l'architecture, à l'API, à la sécurité technique |
| [`ui-ux-design.md`](ui-ux-design.md), [`design.md`](design.md) | Tu modifies une section ou le style |
| [`app-flow.md`](app-flow.md) | Tu vérifies un parcours |
| [`backend-schema.md`](backend-schema.md) | Tu touches à la base |
| [`content-guide.md`](content-guide.md) | Tu écris un texte, une étude de cas, le CV |
| [`seo.md`](seo.md) | Tu touches aux métadonnées, au partage, aux langues |
| [`threat-model.md`](threat-model.md), [`data-inventory.md`](data-inventory.md) | Formulaire, API, données, déploiement |
| [`free-tiers.md`](free-tiers.md), [`runbook.md`](runbook.md) | Service externe, déploiement, panne |
| [`agent-brief.md`](agent-brief.md), [`prompts/kickoff.md`](prompts/kickoff.md) | Début de session avec l'agent, prompts prêts |
| [`agent-journal.md`](agent-journal.md) | L'agent s'est trompé |
| [`backlog.md`](backlog.md) | Une idée nouvelle |
| [`adr/`](adr/) | Une décision d'architecture ou de positionnement |
| [`legal/`](legal/) | Politique de confidentialité FR/EN (brouillons) |

**Dossier `.agents/`** : `workflows/` contient `/seance-debut`, `/seance-fin`, `/audit-site`, `/revue-securite`, `/verifier-dependance`, `/nouvelle-etude-de-cas`. `mcp_config.example.json` est un exemple sans secret. Vérifie le dossier exact dans ton IDE (`.agents/` ou `.agent/`).

**Règles**
1. Un sujet, un fichier de référence.
2. Le code et la documentation changent dans la même PR.
3. **Aucun fait sur toi sans source** : le registre des faits est dans `content-guide.md`.
4. Dépôt public : aucun secret, aucune donnée personnelle de visiteur, aucune URL d'administration.
5. Chaque `[À COMPLÉTER …]` et `[À VÉRIFIER …]` disparaît avant la fin du sprint concerné : `grep -rn "À COMPLÉTER\|À VÉRIFIER" .`
