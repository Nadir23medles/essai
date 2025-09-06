import React from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from './ProductCard';

const FeaturedProductsSection: React.FC = () => {
  const { state } = useApp();
  
  // Prendre les 8 premiers produits comme produits vedettes
  const featuredProducts = state.produits.slice(0, 8);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">PRODUITS VEDETTES</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nos best-sellers recommandés par les experts
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;