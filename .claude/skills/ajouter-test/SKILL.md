---
name: ajouter-test
description: Ajouter un test UI ou API à ce projet Playwright
---
Demande : $ARGUMENTS

1. Analyser la route (page /api_list, appel réel) ou la fonctionnalité (exploration de la page).
2. Proposer les cas de test (nominal, erreurs, limites) avec le résultat attendu.
3. S'arrêter et attendre le choix de l'utilisateur.
4. Automatiser le cas retenu dans tests/api ou tests/ui, selon les conventions existantes.
5. Exécuter le test 3 fois et vérifier que ses assertions peuvent échouer.
6. Résumer le résultat et les écarts avec la documentation.
