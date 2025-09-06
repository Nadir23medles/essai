import React from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from './ProductCard';

const NewArrivalsSection: React.FC = () => {
  const { state } = useApp();
  
  // Filtrer les nouveaux produits
  const newProducts = state.produits.filter(product => product.nouveau).slice(0, 3);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">NOUVEAUTÉS</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les dernières innovations en dermo-cosmétique
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newProducts.map((product) => (
            <div key={product.id} className="group relative">
              <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-4">
                <img 
                  src={product.image} 
                  alt={product.nom} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm font-semibold rounded-full">
                  NOUVEAU
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.nom}</h3>
              <p className="text-gray-600 text-sm mb-3">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-900">
                  {product.prix.toFixed(2)} {state.devise.symbole}
                </span>
                <button className="promotion-btn bg-black text-white px-6 py-2 text-sm font-semibold hover:bg-gray-800 transition-colors">
                  AJOUTER
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivalsSection;