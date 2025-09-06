import { Product, User, Currency } from '../types';

// Données de test pour les produits
export const mockProducts: Product[] = [
  // Produits Visage
  {
    id: '1',
    nom: 'Hydra-Intense Serum',
    marque: 'La Roche-Posay',
    prix: 75.00,
    image: 'https://picsum.photos/600/600?random=1',
    description: 'Sérum hydratant intense avec acide hyaluronique',
    categorie: 'visage',
    sousCategorie: 'serums-traitements',
    stock: 50,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '2',
    nom: 'Glow-Up Vitamin C Cream',
    marque: 'Vichy',
    prix: 89.99,
    image: 'https://picsum.photos/600/600?random=2',
    description: 'Crème éclat avec vitamine C',
    categorie: 'visage',
    sousCategorie: 'cremes-hydratantes',
    stock: 30,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '3',
    nom: 'Clear Skin Foaming Cleanser',
    marque: 'CeraVe',
    prix: 32.50,
    image: 'https://picsum.photos/600/600?random=3',
    description: 'Nettoyant moussant pour peaux à problèmes',
    categorie: 'visage',
    sousCategorie: 'nettoyants',
    stock: 75,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '4',
    nom: 'Age-Defy Retinol Night Cream',
    marque: 'Avène',
    prix: 120.00,
    prixPromo: 84.00,
    image: 'https://picsum.photos/600/600?random=4',
    description: 'Crème de nuit anti-âge au rétinol',
    categorie: 'visage',
    sousCategorie: 'cremes-hydratantes',
    stock: 25,
    nouveau: false,
    exclusif: false,
    enPromotion: true
  },
  {
    id: '5',
    nom: 'Sun-Shield Mineral SPF 50',
    marque: 'La Roche-Posay',
    prix: 45.00,
    image: 'https://picsum.photos/600/600?random=5',
    description: 'Protection solaire minérale SPF 50',
    categorie: 'visage',
    sousCategorie: 'protection-solaire',
    stock: 60,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '6',
    nom: 'Sérum Anti-Âge Révolutionnaire',
    marque: 'Bioderma',
    prix: 89.90,
    image: 'https://picsum.photos/600/600?random=10',
    description: 'Formule innovante avec rétinol et acide hyaluronique',
    categorie: 'visage',
    sousCategorie: 'serums-traitements',
    stock: 40,
    nouveau: true,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '7',
    nom: 'Crème Hydratante 24h',
    marque: 'Eucerin',
    prix: 45.90,
    image: 'https://picsum.photos/600/600?random=11',
    description: 'Hydratation intense avec céramides et niacinamide',
    categorie: 'visage',
    sousCategorie: 'cremes-hydratantes',
    stock: 35,
    nouveau: true,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '8',
    nom: 'Masque Purifiant Argile',
    marque: 'Vichy',
    prix: 32.90,
    image: 'https://picsum.photos/600/600?random=12',
    description: 'Purification en profondeur avec argile verte',
    categorie: 'visage',
    sousCategorie: 'nettoyants',
    stock: 50,
    nouveau: true,
    exclusif: false,
    enPromotion: false
  },

  // Produits Cheveux
  {
    id: '9',
    nom: 'Shampoing Réparateur Intense',
    marque: 'Avène',
    prix: 55.00,
    image: 'https://picsum.photos/600/600?random=6',
    description: 'Shampoing réparateur pour cheveux abîmés',
    categorie: 'cheveux',
    sousCategorie: 'shampoings',
    stock: 45,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '10',
    nom: 'Kératine Végétale en Gélules',
    marque: 'Vichy',
    prix: 48.00,
    image: 'https://picsum.photos/600/600?random=7',
    description: 'Complément alimentaire pour la beauté des cheveux',
    categorie: 'cheveux',
    sousCategorie: 'alimentation-et-complements',
    stock: 20,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '11',
    nom: 'Laque Fixation Forte',
    marque: 'CeraVe',
    prix: 65.00,
    image: 'https://picsum.photos/600/600?random=8',
    description: 'Laque de coiffage à fixation forte',
    categorie: 'cheveux',
    sousCategorie: 'produits-de-coiffage',
    stock: 30,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '12',
    nom: 'Masque Capillaire Hydratant',
    marque: 'La Roche-Posay',
    prix: 42.00,
    prixPromo: 29.40,
    image: 'https://picsum.photos/600/600?random=13',
    description: 'Masque hydratant pour cheveux secs',
    categorie: 'cheveux',
    sousCategorie: 'shampoings',
    stock: 25,
    nouveau: false,
    exclusif: false,
    enPromotion: true
  },

  // Produits Corps
  {
    id: '13',
    nom: 'Gel Douche Hydratant',
    marque: 'Bioderma',
    prix: 28.00,
    image: 'https://picsum.photos/600/600?random=14',
    description: 'Gel douche hydratant pour tous types de peau',
    categorie: 'corps',
    sousCategorie: 'produits-d-hygiene',
    stock: 40,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },
  {
    id: '14',
    nom: 'Lotion Corporelle Anti-Âge',
    marque: 'Eucerin',
    prix: 38.50,
    image: 'https://picsum.photos/600/600?random=15',
    description: 'Lotion corporelle anti-âge avec Q10',
    categorie: 'corps',
    sousCategorie: 'produits-de-beaute-et-bien-etre',
    stock: 35,
    nouveau: false,
    exclusif: false,
    enPromotion: false
  },

  // Produits Exclusifs
  {
    id: '15',
    nom: 'Sérum Exclusif DermoChic',
    marque: 'DermoChic',
    prix: 150.00,
    image: 'https://picsum.photos/600/600?random=16',
    description: 'Sérum exclusif développé par nos experts',
    categorie: 'visage',
    sousCategorie: 'serums-traitements',
    stock: 15,
    nouveau: false,
    exclusif: true,
    enPromotion: false
  },
  {
    id: '16',
    nom: 'Crème Nuit Exclusif',
    marque: 'DermoChic',
    prix: 180.00,
    image: 'https://picsum.photos/600/600?random=17',
    description: 'Crème de nuit exclusive aux ingrédients rares',
    categorie: 'visage',
    sousCategorie: 'cremes-hydratantes',
    stock: 10,
    nouveau: false,
    exclusif: true,
    enPromotion: false
  }
];

// Données de test pour les utilisateurs
export const mockUsers: User[] = [
  {
    id: '1',
    nomUtilisateur: 'Marie Dubois',
    telephone: '+33123456789',
    email: 'marie.dubois@email.com',
    motDePasse: 'password123'
  },
  {
    id: '2',
    nomUtilisateur: 'Jean Martin',
    telephone: '+33987654321',
    email: 'jean.martin@email.com',
    motDePasse: 'password123'
  },
  {
    id: '3',
    nomUtilisateur: 'Sophie Laurent',
    telephone: '+33555666777',
    motDePasse: 'password123'
  }
];

// Devises disponibles
export const currencies: Currency[] = [
  {
    code: 'EUR',
    symbole: '€',
    drapeau: '🇫🇷',
    nom: 'Euro (€)'
  },
  {
    code: 'USD',
    symbole: '$',
    drapeau: '🇺🇸',
    nom: 'Dollar Américain ($)'
  },
  {
    code: 'CAD',
    symbole: 'CA$',
    drapeau: '🇨🇦',
    nom: 'Dollar Canadien (CA$)'
  },
  {
    code: 'DZD',
    symbole: 'DA',
    drapeau: '🇩🇿',
    nom: 'Dinar Algérien (DA)'
  }
];

// Structure des catégories avec sous-catégories
export const categoriesStructure = {
  cheveux: {
    "voir-tout": mockProducts.filter(p => p.categorie === 'cheveux'),
    "marques": ['La Roche-Posay', 'Vichy', 'Avène', 'CeraVe', 'Eucerin', 'Bioderma'],
    "meilleures-ventes": mockProducts.filter(p => p.categorie === 'cheveux').slice(0, 3),
    "alimentation-et-complements": mockProducts.filter(p => p.sousCategorie === 'alimentation-et-complements'),
    "shampoings": mockProducts.filter(p => p.sousCategorie === 'shampoings'),
    "produits-de-coiffage": mockProducts.filter(p => p.sousCategorie === 'produits-de-coiffage'),
    "produits-de-coloration-et-traitement-chimique": []
  },
  visage: {
    "voir-tout": mockProducts.filter(p => p.categorie === 'visage'),
    "nettoyants": mockProducts.filter(p => p.sousCategorie === 'nettoyants'),
    "toniques-essences": [],
    "serums-traitements": mockProducts.filter(p => p.sousCategorie === 'serums-traitements'),
    "cremes-hydratantes": mockProducts.filter(p => p.sousCategorie === 'cremes-hydratantes'),
    "protection-solaire": mockProducts.filter(p => p.sousCategorie === 'protection-solaire')
  },
  corps: {
    "voir-tout": mockProducts.filter(p => p.categorie === 'corps'),
    "produits-d-hygiene": mockProducts.filter(p => p.sousCategorie === 'produits-d-hygiene'),
    "produits-de-beaute-et-bien-etre": mockProducts.filter(p => p.sousCategorie === 'produits-de-beaute-et-bien-etre')
  },
  soins: {
    "voir-tout": [...mockProducts.filter(p => p.categorie === 'visage'), ...mockProducts.filter(p => p.categorie === 'corps')],
    "soins-du-visage": mockProducts.filter(p => p.categorie === 'visage'),
    "soins-du-corps": mockProducts.filter(p => p.categorie === 'corps'),
    "soins-des-cheveux": mockProducts.filter(p => p.categorie === 'cheveux'),
    "soins-des-mains-et-des-pieds": []
  }
};