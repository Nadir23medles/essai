import React from 'react';
import { useAppActions } from '../context/AppContext';

const FeaturedBrandsSection: React.FC = () => {
  const { addNotification } = useAppActions();

  const brands = [
    'La Roche-Posay',
    'Vichy',
    'Avène',
    'CeraVe',
    'Eucerin',
    'Bioderma'
  ];

  const handleBrandClick = (brandName: string) => {
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Marque: ${brandName}`,
      timestamp: Date.now()
    });
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">NOS MARQUES PARTENAIRES</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Les plus grandes marques de dermo-cosmétiques à votre service
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand) => (
            <div key={brand} className="text-center">
              <div 
                className="bg-white p-6 rounded-lg shadow-sm brand-card"
                onClick={() => handleBrandClick(brand)}
              >
                <h3 className="font-semibold text-gray-800">{brand}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBrandsSection;