import React from 'react';
import { AppProvider, useApp, useAppActions } from './context/AppContext';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import Notification from './components/Notification';

const AppContent: React.FC = () => {
  const { state } = useApp();
  const { removeNotification, setNavigation } = useAppActions();

  const handleBackToHome = () => {
    setNavigation('accueil');
  };

  return (
    <div className="bg-gray-50">
      <Header />
      <MainContent />
      <Footer />
      
      {/* Notifications */}
      {state.notifications.map((notification) => (
        <Notification
          key={notification.id}
          notification={notification}
          onRemove={removeNotification}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
