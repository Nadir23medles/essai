import React, { useState } from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { ArrowLeft, Percent, Tag } from 'lucide-react';
import ProductCard from './ProductCard';

interface PromotionsPageProps {
  onBack: () => void;
}

const PromotionsPage: React.FC<PromotionsPageProps> = ({ onBack }) => {
  const { state } = useApp();
  const { addNotification } = useAppActions();
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filtrer les produits en promotion
  const promotionProducts = state.produits.filter(product => product.enPromotion);
  
  // Obtenir les catégories des produits en promotion
  const categories = Array.from(new Set(promotionProducts.map(p => p.categorie)));
  
  // Filtrer par catégorie si sélectionnée
  const filteredProducts = selectedCategory 
    ? promotionProducts.filter(p => p.categorie === selectedCategory)
    : promotionProducts;

  const getDiscountPercentage = (product: any) => {
    if (product.prixPromo && product.prix) {
      return Math.round(((product.prix - product.prixPromo) / product.prix) * 100);
    }
    return 0;
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Filtrage par catégorie: ${category || 'Toutes'}`,
      timestamp: Date.now()
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                Retour
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Percent className="h-8 w-8 text-red-600" />
                  Promotions
                </h1>
                <p className="text-gray-600">{filteredProducts.length} produit(s) en promotion</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtres par catégorie */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer par catégorie</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryClick('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === ''
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Toutes ({promotionProducts.length})
            </button>
            {categories.map(category => {
              const count = promotionProducts.filter(p => p.categorie === category).length;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Produits en promotion */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Tag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune promotion trouvée</h3>
            <p className="text-gray-600">Il n'y a actuellement aucune promotion dans cette catégorie</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const discount = getDiscountPercentage(product);
              return (
                <div key={product.id} className="relative">
                  {/* Badge de réduction */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-red-600 text-white px-3 py-1 text-sm font-bold rounded-full flex items-center gap-1">
                      <Percent className="h-3 w-3" />
                      -{discount}%
                    </div>
                  </div>
                  
                  <ProductCard product={product} />
                </div>
              );
            })}
          </div>
        )}

        {/* Section promotions spéciales */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Promotions Exceptionnelles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-8 rounded-lg text-center">
              <div className="text-4xl font-bold mb-2">-30%</div>
              <h3 className="text-xl font-semibold mb-2">SÉRUMS ANTI-ÂGE</h3>
              <p className="text-sm opacity-90 mb-4">Sur toute la gamme anti-âge</p>
              <button 
                onClick={() => {
                  setSelectedCategory('visage');
                  addNotification({
                    id: Date.now().toString(),
                    type: 'info',
                    message: 'Navigation vers les sérums anti-âge',
                    timestamp: Date.now()
                  });
                }}
                className="bg-white text-red-600 px-6 py-2 font-semibold rounded-md hover:bg-gray-100 transition-colors"
              >
                DÉCOUVRIR
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-8 rounded-lg text-center">
              <div className="text-4xl font-bold mb-2">-50%</div>
              <h3 className="text-xl font-semibold mb-2">PACK DÉCOUVERTE</h3>
              <p className="text-sm opacity-90 mb-4">3 produits au choix</p>
              <button 
                onClick={() => {
                  addNotification({
                    id: Date.now().toString(),
                    type: 'info',
                    message: 'Pack découverte - 3 produits au choix',
                    timestamp: Date.now()
                  });
                }}
                className="bg-white text-orange-600 px-6 py-2 font-semibold rounded-md hover:bg-gray-100 transition-colors"
              >
                DÉCOUVRIR
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-8 rounded-lg text-center">
              <div className="text-4xl font-bold mb-2">-25%</div>
              <h3 className="text-xl font-semibold mb-2">SOINS CHEVEUX</h3>
              <p className="text-sm opacity-90 mb-4">Shampoings et masques</p>
              <button 
                onClick={() => {
                  setSelectedCategory('cheveux');
                  addNotification({
                    id: Date.now().toString(),
                    type: 'info',
                    message: 'Navigation vers les soins cheveux',
                    timestamp: Date.now()
                  });
                }}
                className="bg-white text-purple-600 px-6 py-2 font-semibold rounded-md hover:bg-gray-100 transition-colors"
              >
                DÉCOUVRIR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionsPage;