import React, { useState } from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { Search, User, ShoppingCart, Menu, ChevronDown } from 'lucide-react';
import AuthModal from './AuthModal';
import CartModal from './CartModal';
import SearchModal from './SearchModal';
import CategoryDropdown from './CategoryDropdown';

const Header: React.FC = () => {
  const { state } = useApp();
  const { setSearch, setCurrency, addNotification, setNavigation } = useAppActions();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const cartItemCount = state.panier.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchTerm = formData.get('search') as string;
    setSearch(searchTerm);
    setIsSearchModalOpen(true);
  };

  const handleSearchClick = () => {
    setIsSearchModalOpen(true);
  };

  const handleCurrencyChange = (currency: any) => {
    setCurrency(currency);
    setIsCurrencyDropdownOpen(false);
    addNotification({
      id: Date.now().toString(),
      type: 'success',
      message: `Devise changée: ${currency.nom}`,
      timestamp: Date.now()
    });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Header */}
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 transition-opacity hover:opacity-80">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
                <span className="hidden sm:inline">DermoChic</span>
              </a>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="flex-1 justify-center px-4 hidden lg:flex">
              <div className="relative w-full max-w-md">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                      type="search" 
                      name="search"
                      placeholder="Rechercher des produits..." 
                      className="w-full rounded-full bg-gray-100 pl-10 pr-4 py-2 border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>
                </form>
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center justify-end space-x-2 md:space-x-4">
              {/* Desktop Menu */}
              <div className="hidden items-center space-x-2 lg:flex">
                {/* Currency Selector */}
                <div className="relative">
                  <button 
                    onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                    className="currency-btn flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <span className="text-lg">{state.devise.drapeau}</span>
                    <span className="hidden sm:inline">{state.devise.code} ({state.devise.symbole})</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {isCurrencyDropdownOpen && (
                    <div className="dropdown-menu">
                      <div className="p-2">
                        <div className="space-y-1">
                          {[
                            { code: 'EUR', symbole: '€', drapeau: '🇫🇷', nom: 'Euro (€)' },
                            { code: 'USD', symbole: '$', drapeau: '🇺🇸', nom: 'Dollar Américain ($)' },
                            { code: 'CAD', symbole: 'CA$', drapeau: '🇨🇦', nom: 'Dollar Canadien (CA$)' },
                            { code: 'DZD', symbole: 'DA', drapeau: '🇩🇿', nom: 'Dinar Algérien (DA)' }
                          ].map((currency) => (
                            <button 
                              key={currency.code}
                              onClick={() => handleCurrencyChange(currency)}
                              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded flex items-center gap-3"
                            >
                              <span className="text-lg">{currency.drapeau}</span>
                              <span>{currency.nom}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* User Account */}
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="mobile-btn p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>

                {/* Shopping Cart */}
                <button 
                  onClick={() => setIsCartModalOpen(true)}
                  className="mobile-btn relative p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="flex w-full items-center justify-center border-t py-2 lg:hidden">
            <div className="relative w-full max-w-md">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input 
                    type="search" 
                    name="search"
                    placeholder="Rechercher des produits..." 
                    className="w-full rounded-full bg-gray-100 pl-10 pr-4 py-2 border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </form>
            </div>
          </div>

          {/* Desktop Navigation Menu */}
          <div className="hidden h-12 items-center justify-center lg:flex">
            <nav className="flex space-x-8">
              <CategoryDropdown categoryName="Cheveux" categoryKey="cheveux" />
              <CategoryDropdown categoryName="Visage" categoryKey="visage" />
              <CategoryDropdown categoryName="Corps" categoryKey="corps" />
              <CategoryDropdown categoryName="Soins" categoryKey="soins" />
              <button 
                onClick={() => setNavigation('promotions')}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                Promotions
              </button>
              <button 
                onClick={() => setNavigation('exclusif')}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                Exclusif
              </button>
            </nav>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu lg:hidden bg-white border-t">
            <div className="p-4">
              <nav className="flex flex-col space-y-4">
                <button 
                  onClick={() => {
                    setNavigation('cheveux');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Cheveux
                </button>
                <button 
                  onClick={() => {
                    setNavigation('visage');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Visage
                </button>
                <button 
                  onClick={() => {
                    setNavigation('corps');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Corps
                </button>
                <button 
                  onClick={() => {
                    setNavigation('soins');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Soins
                </button>
                <button 
                  onClick={() => {
                    setNavigation('promotions');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Promotions
                </button>
                <button 
                  onClick={() => {
                    setNavigation('exclusif');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors text-left"
                >
                  Exclusif
                </button>
              </nav>
              <div className="mt-auto space-y-4">
                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700">
                    <span className="text-lg">{state.devise.drapeau}</span>
                    <span>{state.devise.code} ({state.devise.symbole})</span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t pt-4">
                  <button 
                    onClick={() => setIsAuthModalOpen(true)}
                    className="flex items-center gap-2 text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span>Compte</span>
                  </button>
                  <button 
                    onClick={() => setIsCartModalOpen(true)}
                    className="flex items-center gap-2 text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Panier ({cartItemCount})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Modals */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <CartModal isOpen={isCartModalOpen} onClose={() => setIsCartModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </>
  );
};

export default Header;