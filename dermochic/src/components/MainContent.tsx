import React from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';
import FeaturedBrandsSection from './FeaturedBrandsSection';
import NewsletterSection from './NewsletterSection';
import NewArrivalsSection from './NewArrivalsSection';
import FeaturedProductsSection from './FeaturedProductsSection';
import ExpertTipsSection from './ExpertTipsSection';
import PromotionsSection from './PromotionsSection';
import CollectionPage from './CollectionPage';
import PromotionsPage from './PromotionsPage';
import ExclusifPage from './ExclusifPage';
import NouvelleCollectionPage from './NouvelleCollectionPage';

const MainContent: React.FC = () => {
  const { state } = useApp();
  const { setNavigation } = useAppActions();

  const handleBackToHome = () => {
    setNavigation('accueil');
  };

  // Gestion de la navigation
  switch (state.navigationActuelle) {
    case 'promotions':
      return <PromotionsPage onBack={handleBackToHome} />;
    
    case 'exclusif':
      return <ExclusifPage onBack={handleBackToHome} />;
    
    case 'nouvelle-collection':
      return <NouvelleCollectionPage onBack={handleBackToHome} />;
    
    case 'decouvrir':
      return <CollectionPage categoryKey="tous" onBack={handleBackToHome} />;
    
    // Navigation par catégories
    case 'cheveux':
      return <CollectionPage categoryKey="cheveux" onBack={handleBackToHome} />;
    
    case 'visage':
      return <CollectionPage categoryKey="visage" onBack={handleBackToHome} />;
    
    case 'corps':
      return <CollectionPage categoryKey="corps" onBack={handleBackToHome} />;
    
    case 'soins':
      return <CollectionPage categoryKey="soins" onBack={handleBackToHome} />;
    
    // Navigation par sous-catégories
    default:
      if (state.navigationActuelle.includes('-')) {
        const [categoryKey, subcategoryKey] = state.navigationActuelle.split('-', 2);
        return <CollectionPage categoryKey={categoryKey} subcategoryKey={subcategoryKey} onBack={handleBackToHome} />;
      }
      
      // Page d'accueil par défaut
      return (
        <>
          <HeroSection />
          <CategoriesSection />
          <FeaturedBrandsSection />
          <NewsletterSection />
          <NewArrivalsSection />
          <FeaturedProductsSection />
          <ExpertTipsSection />
          <PromotionsSection />
        </>
      );
  }
};

export default MainContent;