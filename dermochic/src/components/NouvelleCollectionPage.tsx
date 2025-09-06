import React, { useState } from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { ArrowLeft, Sparkles, TrendingUp, Award } from 'lucide-react';
import ProductCard from './ProductCard';

interface NouvelleCollectionPageProps {
  onBack: () => void;
}

const NouvelleCollectionPage: React.FC<NouvelleCollectionPageProps> = ({ onBack }) => {
  const { state } = useApp();
  const { addNotification } = useAppActions();
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filtrer les nouveaux produits
  const newProducts = state.produits.filter(product => product.nouveau);
  
  // Obtenir les catégories des nouveaux produits
  const categories = Array.from(new Set(newProducts.map(p => p.categorie)));
  
  // Filtrer par catégorie si sélectionnée
  const filteredProducts = selectedCategory 
    ? newProducts.filter(p => p.categorie === selectedCategory)
    : newProducts;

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
                  <Sparkles className="h-8 w-8 text-blue-600" />
                  Nouvelle Collection
                </h1>
                <p className="text-gray-600">{filteredProducts.length} nouveau(x) produit(s)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Découvrez les Dernières Innovations
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Explorez notre nouvelle collection de produits dermo-cosmétiques révolutionnaires. 
            Ces dernières innovations combinent science et nature pour vous offrir des résultats 
            exceptionnels et une expérience de soin unique.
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
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Toutes ({newProducts.length})
            </button>
            {categories.map(category => {
              const count = newProducts.filter(p => p.categorie === category).length;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Produits nouveaux */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun nouveau produit trouvé</h3>
            <p className="text-gray-600">Il n'y a actuellement aucun nouveau produit dans cette catégorie</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative">
                {/* Badge nouveau */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 text-sm font-bold rounded-full flex items-center gap-1">
                    <Award className="h-3 w-3" />
                    NOUVEAU
                  </div>
                </div>
                
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Section innovations */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Les Innovations de cette Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Technologies Avancées</h3>
              <p className="text-gray-600 text-sm">
                Incorporation des dernières avancées scientifiques en dermo-cosmétique
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Efficacité Améliorée</h3>
              <p className="text-gray-600 text-sm">
                Formulations optimisées pour des résultats plus rapides et durables
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Qualité Certifiée</h3>
              <p className="text-gray-600 text-sm">
                Tests cliniques rigoureux et certifications de qualité internationales
              </p>
            </div>
          </div>
        </div>

        {/* Section tendances */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Tendances 2025</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Découvrez les tendances beauté qui définissent cette année : 
              ingrédients naturels, formules clean beauty et innovations durables.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🌿</div>
                <h3 className="font-semibold mb-2">Clean Beauty</h3>
                <p className="text-sm opacity-90">Formules sans ingrédients controversés</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">♻️</div>
                <h3 className="font-semibold mb-2">Durabilité</h3>
                <p className="text-sm opacity-90">Emballages recyclables et éco-responsables</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🧬</div>
                <h3 className="font-semibold mb-2">Science</h3>
                <p className="text-sm opacity-90">Recherche et développement de pointe</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NouvelleCollectionPage;