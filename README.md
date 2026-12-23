# Tests automatisés automationexercise.com

## Prérequis
- Node.js
- npm
- Git

## Installation

    npm ci
    npx playwright install chromium

## Exécution des tests

    npx playwright test

## Organisation des tests

### Tests UI
- Inscription d'un nouvel utilisateur.
- Recherche et ajout d'un produit au panier.

### Tests API
- Récupération de la liste des produits.
- Recherche d'un produit sans paramètre.
- Vérification de connexion avec des identifiants inconnus.

## Technologies
- Playwright
- TypeScript
- Git
- GitHub Actions
