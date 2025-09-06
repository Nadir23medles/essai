import React from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  showAddToCart = true, 
  className = '' 
}) => {
  const { state } = useApp();
  const { addToCart } = useAppActions();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const displayPrice = product.prixPromo || product.prix;
  const hasDiscount = product.prixPromo && product.prixPromo < product.prix;

  return (
    <div className={`group relative product-card ${className}`}>
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-200">
        <img 
          src={product.image} 
          alt={product.nom} 
          className="h-full w-full object-cover object-center product-image"
        />
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.nouveau && (
            <span className="bg-red-600 text-white px-3 py-1 text-sm font-semibold rounded-full">
              NOUVEAU
            </span>
          )}
          {product.exclusif && (
            <span className="bg-purple-600 text-white px-3 py-1 text-sm font-semibold rounded-full">
              EXCLUSIF
            </span>
          )}
          {product.enPromotion && (
            <span className="bg-orange-600 text-white px-3 py-1 text-sm font-semibold rounded-full">
              PROMO
            </span>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm text-gray-900 truncate">
            <span className="absolute inset-0" aria-hidden="true"></span>
            {product.nom}
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.marque}</p>
          <div className="mt-2 flex items-center space-x-2">
            {hasDiscount ? (
              <>
                <span className="text-sm font-medium text-red-600">
                  {displayPrice.toFixed(2)} {state.devise.symbole}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {product.prix.toFixed(2)} {state.devise.symbole}
                </span>
              </>
            ) : (
              <span className="text-sm font-medium text-gray-900">
                {displayPrice.toFixed(2)} {state.devise.symbole}
              </span>
            )}
          </div>
        </div>
      </div>
      
      {showAddToCart && (
        <div className="absolute bottom-24 left-1/2 w-11/12 -translate-x-1/2 add-to-cart-btn">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300"
          >
            Ajouter au Panier
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;