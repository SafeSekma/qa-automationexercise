# Démarche du projet QA Automation

## 1. Comment j'ai procédé

J'ai commencé par initialiser un projet Playwright avec TypeScript.
J'ai organisé les tests en deux catégories :
- UI : tests réalisés avec un navigateur.
- API : tests exécutés sans navigateur.

J'ai ensuite créé deux tests UI (inscription et ajout au panier)
et trois tests API (liste des produits, recherche sans paramètre
et vérification de connexion avec des identifiants inconnus).

## 2. Travail avec l'assistant IA

J'ai utilisé un assistant IA pour m'accompagner dans la mise en place
du projet, la génération des premiers tests et la configuration
de l'environnement PowerShell.

J'ai vérifié les fichiers générés, les commandes exécutées,
les résultats des tests et corrigé les problèmes rencontrés.

## 3. Test réalisé avec la procédure ajouter-test

J'ai réalisé le test POST /api/verifyLogin avec des identifiants
inconnus.

Résultat attendu : responseCode 404 et message "User not found!".

Le test a été exécuté trois fois avec Playwright.
Les trois exécutions ont réussi.
