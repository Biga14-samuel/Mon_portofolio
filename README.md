# Portfolio — Samnick Biga Raoul Aubin

> Portfolio d'**administrateur réseau et sécurité · SOC analyst junior**. Objectif : obtenir un stage, un emploi junior ou une mission en IT ou cybersécurité.

**Site** : https://raoulbiga-phi.vercel.app · **Dépôt** : `Biga14-samuel/Mon_portofolio`
**Statut** : en amélioration continue, guidée par [`docs/plan.md`](docs/plan.md). L'état réel du code est consigné dans [`docs/current-state.md`](docs/current-state.md).

## Pour qui
Recruteurs et RH (lecture en 30 secondes), responsables techniques (preuves et études de cas), universités et jurys de bourses (version anglaise), clients (missions). Détail : [`docs/prd.md`](docs/prd.md).

## Stack
| Couche | Choix |
|---|---|
| Front | Vue.js ([version et outils à confirmer par l'audit]) |
| Back | FastAPI (Python), hébergé sur Render [à confirmer] |
| Base | PostgreSQL [hébergeur à confirmer] |
| Front hébergé | Vercel (URL actuelle) ; un workflow GitHub Pages existe aussi dans le dépôt [à clarifier : un seul hébergement officiel] |

Raisons des choix : [`docs/adr/`](docs/adr/).

## Documentation
| Document | Contenu |
|---|---|
| [`docs/current-state.md`](docs/current-state.md) | Audit : ce qui est observé et ce qu'il reste à vérifier |
| [`docs/prd.md`](docs/prd.md) | Quoi et pourquoi |
| [`docs/trd.md`](docs/trd.md) | Comment (technique) |
| [`docs/ui-ux-design.md`](docs/ui-ux-design.md), [`docs/design.md`](docs/design.md) | Sections et système de design |
| [`docs/app-flow.md`](docs/app-flow.md) | Parcours |
| [`docs/backend-schema.md`](docs/backend-schema.md) | Base de données |
| [`docs/implementation-plan.md`](docs/implementation-plan.md), [`docs/plan.md`](docs/plan.md) | Ordre technique et calendrier |
| [`docs/content-guide.md`](docs/content-guide.md), [`docs/seo.md`](docs/seo.md) | Contenu, positionnement, SEO |
| [`AGENTS.md`](AGENTS.md), [`docs/agent-brief.md`](docs/agent-brief.md) | Travailler avec un agent IA |

## Lancer en local
> [À COMPLÉTER par l'audit avec les vraies commandes.]
```bash
# front
cd frontend && npm install && npm run dev
# back
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && uvicorn app.main:app --reload
```

## Sécurité
Voir [`SECURITY.md`](SECURITY.md) et [`docs/threat-model.md`](docs/threat-model.md). Un portfolio de sécurité doit lui-même être irréprochable.

## Licence
Le **code** est sous licence MIT ([`LICENSE`](LICENSE)). Les **contenus** (textes, photos, logos, CV, captures) sont © 2026 Samnick Biga Raoul Aubin, tous droits réservés, et ne sont pas couverts par la licence du code.
