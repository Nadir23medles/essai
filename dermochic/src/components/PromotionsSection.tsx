import React from 'react';
import { useAppActions } from '../context/AppContext';

const PromotionsSection: React.FC = () => {
  const { addNotification } = useAppActions();

  const promotions = [
    {
      discount: '-30%',
      title: 'SÉRUMS ANTI-ÂGE',
      description: 'Sur toute la gamme anti-âge'
    },
    {
      discount: '-50%',
      title: 'PACK DÉCOUVERTE',
      description: '3 produits au choix'
    },
    {
      discount: '-25%',
      title: 'SOINS CHEVEUX',
      description: 'Shampoings et masques'
    }
  ];

  const handlePromotionClick = (title: string) => {
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Découverte de la promotion: ${title}`,
      timestamp: Date.now()
    });
  };

  return (
    <section 
      className="py-16 text-white relative"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-4">PROMOTIONS EXCEPTIONNELLES</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Profitez de nos offres limitées sur les meilleurs produits dermo-cosmétiques
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {promotions.map((promotion, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">{promotion.discount}</div>
              <h3 className="text-lg font-semibold mb-2">{promotion.title}</h3>
              <p className="text-sm opacity-90">{promotion.description}</p>
              <button 
                onClick={() => handlePromotionClick(promotion.title)}
                className="promotion-btn mt-4 bg-white text-red-600 px-6 py-2 font-semibold rounded-md hover:bg-gray-100 transition-colors"
              >
                DÉCOUVRIR
              </button>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <p className="text-sm opacity-80">
            *Offres valables jusqu'au 31 décembre 2025. Dans la limite des stocks disponibles.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;