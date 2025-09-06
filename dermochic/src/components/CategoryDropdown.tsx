import React, { useState } from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { ChevronDown } from 'lucide-react';
import { categoriesStructure } from '../data/mockData';

interface CategoryDropdownProps {
  categoryName: string;
  categoryKey: keyof typeof categoriesStructure;
}

const CategoryDropdown: React.FC<CategoryDropdownProps> = ({ categoryName, categoryKey }) => {
  const { state } = useApp();
  const { setNavigation, addNotification } = useAppActions();
  const [isOpen, setIsOpen] = useState(false);

  const categoryData = categoriesStructure[categoryKey];

  const handleSubcategoryClick = (subcategoryKey: string, subcategoryName: string) => {
    setNavigation(`${categoryKey}-${subcategoryKey}`);
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Navigation vers: ${subcategoryName}`,
      timestamp: Date.now()
    });
    setIsOpen(false);
  };

  const handleViewAllClick = () => {
    setNavigation(categoryKey);
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: `Navigation vers: ${categoryName} - Voir tout`,
      timestamp: Date.now()
    });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="nav-link flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
      >
        {categoryName}
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="p-4">
            <div className="grid grid-cols-1 gap-2">
              {/* Voir tout */}
              <button
                onClick={handleViewAllClick}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                Voir tout
              </button>

              {/* Séparateur */}
              <div className="border-t border-gray-200 my-2"></div>

              {/* Sous-catégories */}
              {Object.entries(categoryData).map(([key, products]) => {
                if (key === 'voir-tout' || key === 'marques') return null;
                
                const subcategoryName = key
                  .split('-')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ');

                return (
                  <button
                    key={key}
                    onClick={() => handleSubcategoryClick(key, subcategoryName)}
                    className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    {subcategoryName}
                    {Array.isArray(products) && (
                      <span className="ml-2 text-xs text-gray-400">
                        ({products.length})
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Marques si disponibles */}
              {categoryData.marques && categoryData.marques.length > 0 && (
                <>
                  <div className="border-t border-gray-200 my-2"></div>
                  <div className="px-3 py-1">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Marques populaires
                    </h4>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {categoryData.marques.slice(0, 6).map((brand) => (
                      <button
                        key={brand}
                        onClick={() => {
                          setNavigation(`${categoryKey}-marque-${brand.toLowerCase()}`);
                          addNotification({
                            id: Date.now().toString(),
                            type: 'info',
                            message: `Navigation vers: ${brand}`,
                            timestamp: Date.now()
                          });
                          setIsOpen(false);
                        }}
                        className="w-full text-left px-2 py-1 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDropdown;