import React from 'react';
import { useAppActions } from '../context/AppContext';

const HeroSection: React.FC = () => {
  const { setNavigation, addNotification } = useAppActions();

  const handleNouvelleCollection = () => {
    setNavigation('nouvelle-collection');
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: 'Navigation vers: Nouvelle Collection',
      timestamp: Date.now()
    });
  };

  const handleDecouvrir = () => {
    setNavigation('decouvrir');
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: 'Navigation vers: Découvrir',
      timestamp: Date.now()
    });
  };

  return (
    <section className="relative h-[70vh] w-full hero-bg">
      <div className="absolute inset-0 hero-overlay"></div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl mb-6">
          DERMOCHIC
        </h1>
        <p className="mt-4 max-w-3xl text-xl text-gray-100 mb-8">
          Dermo-cosmétiques haut de gamme pour une peau radieuse et éclatante. 
          Découvrez notre collection exclusive élaborée avec les meilleurs ingrédients.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={handleNouvelleCollection}
            className="bg-black hover:bg-gray-800 text-white font-semibold py-4 px-8 text-lg transition-all duration-300 hover:scale-105 border-2 border-white"
          >
            NOUVELLE COLLECTION
          </button>
          <button 
            onClick={handleDecouvrir}
            className="bg-transparent hover:bg-white hover:text-black text-white font-semibold py-4 px-8 text-lg transition-all duration-300 border-2 border-white"
          >
            DÉCOUVRIR
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;