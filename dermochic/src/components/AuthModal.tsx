import React, { useState } from 'react';
import { useAppActions } from '../context/AppContext';
import { X, Eye, EyeOff, User, Lock, Phone, Mail } from 'lucide-react';
import { LoginForm, RegisterForm } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { setUser, addNotification } = useAppActions();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [loginForm, setLoginForm] = useState<LoginForm>({
    identifiant: '',
    motDePasse: ''
  });

  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    nomUtilisateur: '',
    telephone: '',
    email: '',
    motDePasse: '',
    confirmerMotDePasse: ''
  });

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+33|0)[1-9](\d{8})$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (isLoginMode) {
      if (!loginForm.identifiant.trim()) {
        newErrors.identifiant = 'Identifiant requis';
      }
      if (!loginForm.motDePasse.trim()) {
        newErrors.motDePasse = 'Mot de passe requis';
      }
    } else {
      if (!registerForm.nomUtilisateur.trim()) {
        newErrors.nomUtilisateur = 'Nom d\'utilisateur requis';
      }
      if (!registerForm.telephone.trim()) {
        newErrors.telephone = 'Numéro de téléphone requis';
      } else if (!validatePhone(registerForm.telephone)) {
        newErrors.telephone = 'Format de téléphone invalide';
      }
      if (registerForm.email && !validateEmail(registerForm.email)) {
        newErrors.email = 'Format d\'email invalide';
      }
      if (!registerForm.motDePasse.trim()) {
        newErrors.motDePasse = 'Mot de passe requis';
      } else if (registerForm.motDePasse.length < 8) {
        newErrors.motDePasse = 'Le mot de passe doit contenir au moins 8 caractères';
      }
      if (registerForm.motDePasse !== registerForm.confirmerMotDePasse) {
        newErrors.confirmerMotDePasse = 'Les mots de passe ne correspondent pas';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulation d'une requête API
    setTimeout(() => {
      const user = mockUsers.find(u => 
        u.telephone === loginForm.identifiant || 
        u.email === loginForm.identifiant
      );

      if (user && user.motDePasse === loginForm.motDePasse) {
        setUser(user);
        addNotification({
          id: Date.now().toString(),
          type: 'success',
          message: `Bienvenue ${user.nomUtilisateur} !`,
          timestamp: Date.now()
        });
        onClose();
        setLoginForm({ identifiant: '', motDePasse: '' });
      } else {
        addNotification({
          id: Date.now().toString(),
          type: 'error',
          message: 'Identifiants incorrects',
          timestamp: Date.now()
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulation d'une requête API
    setTimeout(() => {
      const newUser = {
        id: (mockUsers.length + 1).toString(),
        nomUtilisateur: registerForm.nomUtilisateur,
        telephone: registerForm.telephone,
        email: registerForm.email || undefined,
        motDePasse: registerForm.motDePasse
      };

      setUser(newUser);
      addNotification({
        id: Date.now().toString(),
        type: 'success',
        message: `Compte créé avec succès ! Bienvenue ${newUser.nomUtilisateur} !`,
        timestamp: Date.now()
      });
      onClose();
      setRegisterForm({
        nomUtilisateur: '',
        telephone: '',
        email: '',
        motDePasse: '',
        confirmerMotDePasse: ''
      });
      setIsLoading(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {isLoginMode ? 'Connexion' : 'Inscription'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Toggle Mode */}
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setIsLoginMode(true)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isLoginMode
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => setIsLoginMode(false)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                !isLoginMode
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Inscription
            </button>
          </div>

          {isLoginMode ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone ou Email
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={loginForm.identifiant}
                    onChange={(e) => setLoginForm({ ...loginForm, identifiant: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+33123456789 ou email@example.com"
                  />
                </div>
                {errors.identifiant && (
                  <p className="mt-1 text-sm text-red-600">{errors.identifiant}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginForm.motDePasse}
                    onChange={(e) => setLoginForm({ ...loginForm, motDePasse: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Votre mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.motDePasse && (
                  <p className="mt-1 text-sm text-red-600">{errors.motDePasse}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-md transition-colors"
              >
                {isLoading ? 'Connexion...' : 'Se connecter'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom d'utilisateur *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={registerForm.nomUtilisateur}
                    onChange={(e) => setRegisterForm({ ...registerForm, nomUtilisateur: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Votre nom d'utilisateur"
                  />
                </div>
                {errors.nomUtilisateur && (
                  <p className="mt-1 text-sm text-red-600">{errors.nomUtilisateur}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro de téléphone *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    value={registerForm.telephone}
                    onChange={(e) => setRegisterForm({ ...registerForm, telephone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+33123456789"
                  />
                </div>
                {errors.telephone && (
                  <p className="mt-1 text-sm text-red-600">{errors.telephone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse email (optionnel)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="email@example.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={registerForm.motDePasse}
                    onChange={(e) => setRegisterForm({ ...registerForm, motDePasse: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Minimum 8 caractères"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.motDePasse && (
                  <p className="mt-1 text-sm text-red-600">{errors.motDePasse}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmer le mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={registerForm.confirmerMotDePasse}
                    onChange={(e) => setRegisterForm({ ...registerForm, confirmerMotDePasse: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Confirmez votre mot de passe"
                  />
                </div>
                {errors.confirmerMotDePasse && (
                  <p className="mt-1 text-sm text-red-600">{errors.confirmerMotDePasse}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-md transition-colors"
              >
                {isLoading ? 'Création...' : 'Créer le compte'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLoginMode ? "Pas encore de compte ? " : "Déjà un compte ? "}
              <button
                onClick={() => setIsLoginMode(!isLoginMode)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {isLoginMode ? 'Créer un compte' : 'Se connecter'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;