import React, { useState } from 'react';
import { useAppActions } from '../context/AppContext';

const Footer: React.FC = () => {
  const { addNotification } = useAppActions();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    
    // Simulation d'une requête API
    setTimeout(() => {
      addNotification({
        id: Date.now().toString(),
        type: 'success',
        message: `Merci ! Vous êtes abonné à notre newsletter avec l'email: ${email}`,
        timestamp: Date.now()
      });
      setEmail('');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <footer className="bg-white text-gray-900">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="flex items-center gap-2 text-xl font-bold">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
              <span>DermoChic</span>
            </a>
            <p className="mt-4 text-sm text-gray-600">
              Dermo-cosmétiques haut de gamme pour une peau radieuse.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-600 transition-opacity hover:opacity-80">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-600 transition-opacity hover:opacity-80">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-600 transition-opacity hover:opacity-80">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold">Boutique</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Nouveautés</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Meilleures Ventes</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Soins de la Peau</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Coffrets</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Service Client</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Contactez-nous</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">FAQ</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Livraison & Retours</a></li>
              <li><a href="#" className="text-gray-600 transition-opacity hover:opacity-80">Suivre ma Commande</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Newsletter</h3>
            <p className="mt-4 text-sm text-gray-600">
              Abonnez-vous pour recevoir les dernières informations sur les soldes, les nouveautés et plus encore.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex items-center gap-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Entrez votre email" 
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                required
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {isLoading ? '...' : 'S\'abonner'}
              </button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2025 DermoChic. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;