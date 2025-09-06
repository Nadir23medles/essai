import React, { useState } from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { ArrowLeft, Star, Crown, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

interface ExclusifPageProps {
  onBack: () => void;
}

const ExclusifPage: React.FC<ExclusifPageProps> = ({ onBack }) => {
  const { state } = useApp();
  const { addNotification } = useAppActions();
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filtrer les produits exclusifs
  const exclusiveProducts = state.produits.filter(product => product.exclusif);
  
  // Obtenir les catégories des produits exclusifs
  const categories = Array.from(new Set(exclusiveProducts.map(p => p.categorie)));
  
  // Filtrer par catégorie si sélectionnée
  const filteredProducts = selectedCategory 
    ? exclusiveProducts.filter(p => p.categorie === selectedCategory)
    : exclusiveProducts;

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
                  <Crown className="h-8 w-8 text-purple-600" />
                  Exclusif
                </h1>
                <p className="text-gray-600">{filteredProducts.length} produit(s) exclusif(s)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-full">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Collection Exclusif DermoChic
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Découvrez notre collection exclusive de produits dermo-cosmétiques développés par nos experts. 
            Ces formulations uniques ne sont disponibles que chez DermoChic et sont élaborées avec les 
            ingrédients les plus rares et les plus efficaces.
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer par catégorie</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryClick('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === ''
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Toutes ({exclusiveProducts.length})
            </button>
            {categories.map(category => {
              const count = exclusiveProducts.filter(p => p.categorie === category).length;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Produits exclusifs */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Crown className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit exclusif trouvé</h3>
            <p className="text-gray-600">Il n'y a actuellement aucun produit exclusif dans cette catégorie</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative">
                {/* Badge exclusif */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 text-sm font-bold rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    EXCLUSIF
                  </div>
                </div>
                
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Section avantages exclusifs */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Pourquoi choisir nos produits exclusifs ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Formulations Uniques</h3>
              <p className="text-gray-600 text-sm">
                Développées exclusivement par nos experts dermatologues avec des ingrédients rares
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Crown className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Qualité Premium</h3>
              <p className="text-gray-600 text-sm">
                Standards de qualité les plus élevés avec des tests cliniques rigoureux
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Disponibilité Limitée</h3>
              <p className="text-gray-600 text-sm">
                Produits en édition limitée, disponibles uniquement chez DermoChic
              </p>
            </div>
          </div>
        </div>

        {/* Section conseils experts */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Conseils d'Experts</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Nos dermatologues recommandent d'utiliser nos produits exclusifs en complément 
              d'une routine de soins adaptée à votre type de peau.
            </p>
            <button 
              onClick={() => {
                addNotification({
                  id: Date.now().toString(),
                  type: 'info',
                  message: 'Consultation avec nos experts dermatologues',
                  timestamp: Date.now()
                });
              }}
              className="bg-white text-purple-600 px-8 py-3 font-semibold rounded-md hover:bg-gray-100 transition-colors"
            >
              Consulter un Expert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExclusifPage;