# Schéma backend — Base de données — Portfolio

> Version 1.0 · 26 octobre 2026. **Schéma cible**. Le schéma **réel** n'est pas connu : la première tâche de l'agent est de le relever (`/audit-site`) et d'écrire l'écart dans la section 9. **Ne casse jamais les données existantes.**
> Contexte : [`trd.md`](trd.md), [`data-inventory.md`](data-inventory.md).

## 1. Conventions
PostgreSQL ; tables en `snake_case` pluriel ; identifiants **UUID** ; dates `timestamptz` en UTC ; migrations Alembic [si c'est l'outil existant] versionnées et relues ; étendre puis contracter ; aucune donnée personnelle de visiteur hors de `contact_messages`.

## 2. Principe : le contenu vit dans Git
Les tables de contenu (§ 4) sont **alimentées par la commande `sync`** à partir de `content/` (ADR 0003). Elles servent à l'API (si on la garde) et à la recherche, **pas** à l'édition. Si le site a déjà un contenu édité en base, cette section est adaptée avant toute migration.

## 3. Diagramme
```mermaid
erDiagram
  projects ||--o{ project_translations : traduit
  projects ||--o{ project_skills : utilise
  skills ||--o{ project_skills : concerne
  skill_categories ||--o{ skills : regroupe
  organizations ||--o{ experiences : emploie
  experiences ||--o{ experience_translations : traduit
  education_items ||--o{ education_translations : traduit

  projects { uuid id PK
    string slug UK
    string domain
    date started_on
    date ended_on
    bool featured
    int sort_order
    string status }
  project_translations { uuid id PK
    uuid project_id FK
    string locale
    string title
    string summary
    text content_md
    string seo_title
    string seo_description }
  skills { uuid id PK
    uuid category_id FK
    string name
    string slug UK }
  organizations { uuid id PK
    string name
    string relation
    int year
    string logo_path
    string permission_status
    date verified_at }
  contact_messages { uuid id PK
    string name
    string email
    text message
    string locale
    string ip_hash
    timestamptz created_at
    timestamptz handled_at }
```

## 4. Tables de contenu (alimentées par `sync`)
| Table | Colonnes principales | Notes |
|---|---|---|
| `projects` | `id`, `slug` (unique), `domain`, `started_on`, `ended_on`, `featured`, `sort_order`, `status` (`draft`, `published`) | 15 à 20 vitrines maximum |
| `project_translations` | `project_id`, `locale` (`fr`, `en`), `title`, `summary`, `content_md`, `seo_title`, `seo_description` | Unique `(project_id, locale)` ; Markdown **assaini** à l'affichage |
| `skill_categories`, `skills` | nom, slug, ordre | Chaque compétence liée à ≥ 1 projet |
| `project_skills` | `project_id`, `skill_id` | |
| `organizations` | `name`, `relation` (stage, formation, emploi…), `year`, `logo_path`, **`permission_status`** (`granted`, `pending`, `none`), `verified_at` | **Un logo n'est affiché que si `granted`** |
| `experiences`, `experience_translations` | période, rôle, organisation ; traductions | Réalisations vérifiables |
| `education_items`, `education_translations` | établissement, diplôme, mention, période | Exactitude obligatoire |
| `certifications` | nom, émetteur, date, `verification_url` | **Seulement les obtenues** |
| `site_settings` | `key`, `value`, `updated_at` | Ex. `availability` (texte + date) |

## 5. Tables d'exploitation
### `contact_messages`
| Colonne | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `name` | text | ≤ 100 caractères |
| `email` | text | Validé ; ≤ 254 |
| `message` | text | ≤ 4 000 caractères ; nettoyé |
| `locale` | text | `fr` ou `en` |
| `ip_hash` | text | Haché avec un sel serveur, **jamais l'IP en clair** ; sert à la limite de débit |
| `user_agent_class` | text | Facultatif, grossier (mobile/bureau) |
| `created_at`, `handled_at` | timestamptz | |
**Rétention : 12 mois** après `handled_at`, puis suppression. Index : `created_at`.

### `event_counts` (facultatif)
`day` (date) · `event` (`cv_download_fr`, `cv_download_en`, `contact_click`…) · `count`. **Agrégé par jour, aucune donnée personnelle.**

### `content_sync_runs`
`id`, `started_at`, `finished_at`, `status`, `items_created`, `items_updated`, `error` (sans donnée sensible).

## 6. Contraintes
`CHECK` : longueurs maximales de `contact_messages`, `locale IN ('fr','en')`, `permission_status IN ('granted','pending','none')`. Clés étrangères explicites. Unicité des slugs.

## 7. Requêtes
Sélectionner les champs utiles ; pas de `SELECT *` exposé ; réponses d'API typées (`response_model`) ; pagination si la liste dépasse 50 éléments ; requêtes paramétrées (ORM).

## 8. Rétention (tâche planifiée)
| Donnée | Durée | Action |
|---|---|---|
| `contact_messages` | 12 mois après traitement | Supprimer |
| `ip_hash` | Avec le message | Supprimé avec lui |
| `event_counts` | Illimitée (aucune donnée personnelle) | — |

## 9. Écart avec l'existant (à remplir par l'audit)
| Élément | Existant | Cible | Action de migration |
|---|---|---|---|
| Tables actuelles | [à relever] | § 4–5 | [à décider] |
| Contenu en base ou dans le code | [à relever] | Contenu dans Git | [à décider] |
| Formulaire de contact : stockage | [à relever] | `contact_messages` | [à décider] |

## 10. Migrations
Relues par le propriétaire, **jamais lancées par un agent hors de la base locale**, avec sauvegarde préalable. Une migration qui touche des données personnelles met à jour `data-inventory.md` dans la même PR.

## Historique
| Date | Changement |
|---|---|
| 2026-10-26 | Schéma cible initial (existant à relever) |
