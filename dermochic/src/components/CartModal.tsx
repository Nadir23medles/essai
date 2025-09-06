import React from 'react';
import { useApp, useAppActions } from '../context/AppContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { state } = useApp();
  const { updateCartQuantity, removeFromCart, clearCart, addNotification } = useAppActions();

  const cartItems = state.panier;
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => {
    const price = item.product.prixPromo || item.product.prix;
    return total + (price * item.quantity);
  }, 0);
  const tax = subtotal * 0.2; // 20% de TVA
  const total = subtotal + tax;

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId: string) => {
    removeFromCart(productId);
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: 'Produit retiré du panier',
      timestamp: Date.now()
    });
  };

  const handleClearCart = () => {
    clearCart();
    addNotification({
      id: Date.now().toString(),
      type: 'info',
      message: 'Panier vidé',
      timestamp: Date.now()
    });
  };

  const handleCheckout = () => {
    addNotification({
      id: Date.now().toString(),
      type: 'success',
      message: 'Commande passée avec succès !',
      timestamp: Date.now()
    });
    clearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="h-6 w-6" />
            Panier ({totalItems})
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Votre panier est vide</h3>
              <p className="text-gray-600 mb-6">Découvrez nos produits et ajoutez-les à votre panier</p>
              <button
                onClick={onClose}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition-colors"
              >
                Continuer mes achats
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.nom}
                        className="h-16 w-16 object-cover rounded-md"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {item.product.nom}
                      </h3>
                      <p className="text-sm text-gray-500">{item.product.marque}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        {item.product.prixPromo ? (
                          <>
                            <span className="text-sm font-medium text-red-600">
                              {item.product.prixPromo.toFixed(2)} {state.devise.symbole}
                            </span>
                            <span className="text-sm text-gray-500 line-through">
                              {item.product.prix.toFixed(2)} {state.devise.symbole}
                            </span>
                          </>
                        ) : (
                          <span className="text-sm font-medium text-gray-900">
                            {item.product.prix.toFixed(2)} {state.devise.symbole}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="text-sm font-medium text-gray-900 w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">
                        {((item.product.prixPromo || item.product.prix) * item.quantity).toFixed(2)} {state.devise.symbole}
                      </span>
                      <button
                        onClick={() => handleRemoveItem(item.product.id)}
                        className="p-1 text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t pt-6">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Sous-total ({totalItems} articles)</span>
                    <span className="font-medium">{subtotal.toFixed(2)} {state.devise.symbole}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">TVA (20%)</span>
                    <span className="font-medium">{tax.toFixed(2)} {state.devise.symbole}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span>{total.toFixed(2)} {state.devise.symbole}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={handleClearCart}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-md transition-colors"
                  >
                    Vider le panier
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
                  >
                    Commander
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;