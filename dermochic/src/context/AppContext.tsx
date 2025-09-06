import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Product, User, CartItem, Notification, Currency } from '../types';
import { mockProducts, mockUsers, currencies } from '../data/mockData';

// État initial
const initialState: AppState = {
  produits: mockProducts,
  utilisateur: null,
  panier: [],
  recherche: '',
  filtreActif: '',
  navigationActuelle: 'accueil',
  devise: currencies[0], // EUR par défaut
  notifications: []
};

// Types d'actions
type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'SET_NAVIGATION'; payload: string }
  | { type: 'SET_CURRENCY'; payload: Currency }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, utilisateur: action.payload };
    
    case 'ADD_TO_CART':
      const existingItem = state.panier.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          panier: state.panier.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      } else {
        return {
          ...state,
          panier: [...state.panier, { product: action.payload, quantity: 1 }]
        };
      }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        panier: state.panier.filter(item => item.product.id !== action.payload)
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        panier: state.panier.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_CART':
      return { ...state, panier: [] };
    
    case 'SET_SEARCH':
      return { ...state, recherche: action.payload };
    
    case 'SET_FILTER':
      return { ...state, filtreActif: action.payload };
    
    case 'SET_NAVIGATION':
      return { ...state, navigationActuelle: action.payload };
    
    case 'SET_CURRENCY':
      return { ...state, devise: action.payload };
    
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      };
    
    default:
      return state;
  }
};

// Contexte
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personnalisé
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Actions helpers
export const useAppActions = () => {
  const { dispatch } = useApp();

  const setUser = (user: User | null) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const addToCart = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    addNotification({
      id: Date.now().toString(),
      type: 'success',
      message: `${product.nom} ajouté au panier !`,
      timestamp: Date.now()
    });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setSearch = (search: string) => {
    dispatch({ type: 'SET_SEARCH', payload: search });
  };

  const setFilter = (filter: string) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  const setNavigation = (navigation: string) => {
    dispatch({ type: 'SET_NAVIGATION', payload: navigation });
  };

  const setCurrency = (currency: Currency) => {
    dispatch({ type: 'SET_CURRENCY', payload: currency });
  };

  const addNotification = (notification: Notification) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  };

  const removeNotification = (notificationId: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: notificationId });
  };

  return {
    setUser,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    setSearch,
    setFilter,
    setNavigation,
    setCurrency,
    addNotification,
    removeNotification
  };
};