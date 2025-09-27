import React, { useState } from 'react';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { HeroBanner } from './components/HeroBanner';
import { ProductCategories } from './components/ProductCategories';
import { PromoSection } from './components/PromoSection';
import { Footer } from './components/Footer';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLoginClick={() => setShowAuthModal(true)}
        cartCount={cartCount}
      />
      <HeroBanner />
      <ProductCategories />
      <PromoSection />
      <Footer />
      
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}

export default App;