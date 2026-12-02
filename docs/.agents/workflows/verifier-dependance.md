# /verifier-dependance

Description : décider si un paquet peut entrer dans le projet. Je te donne le nom.

1. Front : `npm view <paquet> name version time peerDependencies license`. Back : version et date sur PyPI. Utilise aussi Context7.
2. Donne : version stable, **date de publication** (refus si < 14 jours), licence, compatibilité avec nos versions, maintenance récente, poids ajouté au bundle (front).
3. Cherche des alternatives plus légères ou déjà présentes.
4. Conclus : adopter / refuser / vérifier plus, avec la raison. **N'installe rien.**
