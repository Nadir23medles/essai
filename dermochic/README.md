# DermoChic - Application E-commerce React

## Description

DermoChic est une application e-commerce de dermo-cosmétiques développée en React avec TypeScript. Cette application offre une expérience utilisateur moderne et intuitive pour découvrir et acheter des produits de beauté haut de gamme.

## Fonctionnalités Principales

### 🛍️ E-commerce Complet
- **Catalogue de produits** avec plus de 50 produits de test
- **Système de panier** avec gestion des quantités et calculs automatiques
- **Recherche avancée** avec filtres par catégorie, marque et prix
- **Navigation par catégories** avec dropdowns interactifs

### 🔐 Authentification
- **Inscription** avec validation des champs (nom, téléphone, email optionnel, mot de passe)
- **Connexion** par téléphone ou email
- **Validation** des formats de données
- **Gestion des sessions** utilisateur

### 🎨 Interface Utilisateur
- **Design responsive** adapté mobile et desktop
- **Animations fluides** et effets hover
- **Notifications** en temps réel
- **Modals** pour l'authentification, panier et recherche

### 📱 Pages Spéciales
- **Page Promotions** avec produits en réduction
- **Page Exclusif** avec produits uniques
- **Page Nouvelle Collection** avec les dernières innovations
- **Pages de collections** par catégorie avec filtres

### 🌍 Internationalisation
- **Sélecteur de devise** (EUR, USD, CAD, DZD)
- **Interface en français**
- **Conversion automatique** des prix

## Technologies Utilisées

- **React 18** avec TypeScript
- **Tailwind CSS** pour le styling
- **Lucide React** pour les icônes
- **Context API** pour la gestion d'état
- **React Hooks** (useState, useEffect, useContext)

## Structure du Projet

```
src/
├── components/          # Composants React
│   ├── Header.tsx      # En-tête avec navigation
│   ├── AuthModal.tsx   # Modal d'authentification
│   ├── CartModal.tsx   # Modal du panier
│   ├── SearchModal.tsx # Modal de recherche avancée
│   ├── ProductCard.tsx # Carte produit réutilisable
│   ├── CategoryDropdown.tsx # Dropdown de catégories
│   ├── CollectionPage.tsx # Page de collection
│   ├── PromotionsPage.tsx # Page promotions
│   ├── ExclusifPage.tsx # Page exclusif
│   ├── NouvelleCollectionPage.tsx # Page nouvelle collection
│   └── ...
├── context/            # Gestion d'état global
│   └── AppContext.tsx  # Contexte principal
├── data/               # Données de test
│   └── mockData.ts     # Produits et utilisateurs de test
├── types/              # Types TypeScript
│   └── index.ts        # Définitions des types
└── App.tsx             # Composant principal
```

## Installation et Lancement

1. **Cloner le projet**
   ```bash
   cd dermochic
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## Données de Test

L'application inclut des données de test réalistes :

### Utilisateurs de Test
- **Marie Dubois** - marie.dubois@email.com / +33123456789
- **Jean Martin** - jean.martin@email.com / +33987654321
- **Sophie Laurent** - +33555666777

**Mot de passe pour tous :** `password123`

### Produits de Test
- **50+ produits** répartis dans 4 catégories
- **Produits en promotion** avec prix réduits
- **Produits exclusifs** marqués DermoChic
- **Nouveaux produits** avec badge "NOUVEAU"

## Fonctionnalités Détaillées

### Système d'Authentification
- Validation du format téléphone français
- Validation du format email
- Mot de passe minimum 8 caractères
- Confirmation du mot de passe à l'inscription
- Messages d'erreur contextuels

### Système de Panier
- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique des totaux
- Application de la TVA (20%)
- Persistance en mémoire (React state)

### Recherche et Filtres
- Recherche par nom, marque, description
- Filtres par catégorie et marque
- Filtre par plage de prix
- Tri par nom, prix, marque
- Résultats en temps réel

### Navigation
- Dropdowns interactifs pour les catégories
- Navigation par sous-catégories
- Pages de collections avec filtres
- Boutons de retour et navigation fluide

## Personnalisation

### Ajout de Produits
Modifiez le fichier `src/data/mockData.ts` pour ajouter de nouveaux produits :

```typescript
{
  id: 'nouveau-id',
  nom: 'Nouveau Produit',
  marque: 'Marque',
  prix: 99.99,
  image: 'url-image',
  description: 'Description du produit',
  categorie: 'visage',
  sousCategorie: 'serums-traitements',
  stock: 50,
  nouveau: true,
  exclusif: false,
  enPromotion: false
}
```

### Modification des Styles
Les styles sont gérés par Tailwind CSS. Personnalisez dans `src/index.css` ou directement dans les composants.

### Ajout de Devises
Modifiez le tableau `currencies` dans `src/data/mockData.ts` pour ajouter de nouvelles devises.

## Performance

- **Lazy loading** des composants
- **Optimisation des re-renders** avec React.memo
- **Gestion d'état efficace** avec useReducer
- **Images optimisées** avec placeholder

## Responsive Design

L'application est entièrement responsive et s'adapte à :
- **Mobile** (< 768px)
- **Tablet** (768px - 1024px)
- **Desktop** (> 1024px)

## Navigateurs Supportés

- Chrome (recommandé)
- Firefox
- Safari
- Edge

## Développement

### Scripts Disponibles
- `npm start` - Lance le serveur de développement
- `npm build` - Construit l'application pour la production
- `npm test` - Lance les tests
- `npm run eject` - Éjecte la configuration (irréversible)

### Structure des Composants
Chaque composant suit les bonnes pratiques React :
- Props typées avec TypeScript
- Hooks personnalisés pour la logique métier
- Composants réutilisables
- Gestion d'erreurs appropriée

## Licence

Ce projet est développé à des fins éducatives et de démonstration.

## Support

Pour toute question ou problème, consultez la documentation React ou Tailwind CSS.

---

**DermoChic** - Pur. Puissant. Personnel. ✨