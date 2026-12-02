# Runbook d'exploitation — Portfolio

## 1. Architecture en production
- **Frontend** : Vercel (`raoulbiga-phi.vercel.app`) — déploiement officiel unique.
- **Backend** : FastAPI sur Render (offre gratuite).
- **Base de données** : PostgreSQL (offre gratuite).

## 2. Procédure en cas de panne
1. **Site front inaccessible** : vérifier le dernier déploiement dans le tableau de bord Vercel et les logs de build.
2. **Formulaire de contact en erreur ou lent** :
   - Sur l'offre gratuite Render, l'API se met en veille après inactivité (**cold start** de 30 à 50 s).
   - Vérifier l'endpoint de santé `/health` de l'API et les logs Render.
3. **Erreur de base de données** : vérifier la chaîne de connexion dans les variables d'environnement Render (ne jamais logger de secret) et l'état des migrations Alembic.
