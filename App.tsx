
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import AuthScreen from './components/AuthScreen';
import MainLayout from './components/MainLayout';
import { useAppContext } from './context/AppContext';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { currentUser } = useAppContext();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 8000); // Splash screen for 8 seconds

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
      {currentUser ? <MainLayout /> : <AuthScreen />}
    </div>
  );
};

export default App;
