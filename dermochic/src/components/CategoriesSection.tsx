import React from 'react';
import { useAppActions } from '../context/AppContext';

const CategoriesSection: React.FC = () => {
  const { setNavigation, addNotification } = useAppActions();

  const categories = [
    {
      id: 'visage',
      nom: 'SOINS VISAGE',
      description: 'Nettoyants, sérums, crèmes hydratantes',
      image: 'https://picsum.photos/400/400?random=1'
    },
    {
      id: 'cheveux',
      nom: 'SOINS CHEVEUX',
      description: 'Shampoings, masques, traitements',
      image: 'https://picsum.photos/400/400?random=2'
    },
    {
      id: 'corps',
      nom: 'SOINS CORPS',
      description: 'Gels douche, lotions, exfoliants',
      image: 'https://picsum.photos/400/400?random=3'
    },
    {
      id: 'maquillage',
      nom: 'MAQUILLAGE',
      description: 'Fond de teint, rouges à lèvres, mascara',
      image: 'https://picsum.photos/400/400?random=4'
    }
  ];

  const handleCategoryClick = (categoryId: string, categoryName: string) => {
    setNavigation(categoryId);
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Navigation vers: ${categoryName}`,
      timestamp: Date.now()
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">CATÉGORIES</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez nos collections spécialisées pour tous vos besoins beauté
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div 
              key={category.id}
              className="group cursor-pointer"
              onClick={() => handleCategoryClick(category.id, category.nom)}
            >
              <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-4">
                <img 
                  src={category.image} 
                  alt={category.nom} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.nom}</h3>
              <p className="text-gray-600 text-sm">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;