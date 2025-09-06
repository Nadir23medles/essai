// Types pour les produits
export interface Product {
  id: string;
  nom: string;
  marque: string;
  prix: number;
  prixPromo?: number;
  image: string;
  description: string;
  categorie: string;
  sousCategorie: string;
  stock: number;
  nouveau?: boolean;
  exclusif?: boolean;
  enPromotion?: boolean;
}

// Types pour les utilisateurs
export interface User {
  id: string;
  nomUtilisateur: string;
  telephone: string;
  email?: string;
  motDePasse: string;
}

// Types pour le panier
export interface CartItem {
  product: Product;
  quantity: number;
}

// Types pour les catégories
export interface Category {
  id: string;
  nom: string;
  sousCategories: string[];
  produits: Product[];
}

// Types pour les devises
export interface Currency {
  code: string;
  symbole: string;
  drapeau: string;
  nom: string;
}

// Types pour l'état de l'application
export interface AppState {
  produits: Product[];
  utilisateur: User | null;
  panier: CartItem[];
  recherche: string;
  filtreActif: string;
  navigationActuelle: string;
  devise: Currency;
  notifications: Notification[];
}

// Types pour les notifications
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  timestamp: number;
}

// Types pour les formulaires d'authentification
export interface LoginForm {
  identifiant: string; // téléphone ou email
  motDePasse: string;
}

export interface RegisterForm {
  nomUtilisateur: string;
  telephone: string;
  email?: string;
  motDePasse: string;
  confirmerMotDePasse: string;
}

// Types pour les résultats de recherche
export interface SearchResult {
  produits: Product[];
  categories: string[];
  marques: string[];
}