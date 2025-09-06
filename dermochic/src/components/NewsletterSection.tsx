import React, { useState } from 'react';
import { useAppActions } from '../context/AppContext';

const NewsletterSection: React.FC = () => {
  const { addNotification } = useAppActions();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    
    // Simulation d'une requête API
    setTimeout(() => {
      addNotification({
        id: Date.now().toString(),
        type: 'success',
        message: `Merci ! Vous êtes maintenant abonné à notre newsletter avec l'email: ${email}`,
        timestamp: Date.now()
      });
      setEmail('');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section className="py-16 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">RESTEZ INFORMÉ</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Recevez en exclusivité nos nouveautés, conseils d'experts et offres spéciales
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse email" 
            className="flex-1 px-4 py-3 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-white"
            required
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="promotion-btn bg-white text-black px-6 py-3 font-semibold rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Abonnement...' : 'S\'ABONNER'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;