import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSlideOver from './components/CartSlideOver';
import IntroPage from './pages/IntroPage';
import StorePage from './pages/StorePage';
import PrebuiltsPage from './pages/PrebuiltsPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';

const initialBuild = {
  CPU: null,
  Motherboard: null,
  RAM: null,
  GPU: null,
  Storage: null,
  PowerSupply: null,
  Cabinet: null,
  Prebuilt: null,
};

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [build, setBuild] = useState(() => {
    const saved = localStorage.getItem('nexusRigsBuild');
    return saved ? JSON.parse(saved) : initialBuild;
  });

  useEffect(() => {
    localStorage.setItem('nexusRigsBuild', JSON.stringify(build));
  }, [build]);

  const handleAddProduct = (category, product) => {
    if (category === 'Prebuilt') {
      // If adding a prebuilt, clear everything else to avoid mixing custom parts with a prebuilt system
      setBuild({ ...initialBuild, Prebuilt: product });
    } else {
      // If adding a custom part, clear Prebuilt if any exists
      setBuild(prev => ({
        ...prev,
        Prebuilt: null,
        [category]: product
      }));
    }
    // Open cart automatically when an item is added to show feedback
    setIsCartOpen(true);
  };

  const handleRemoveProduct = (category) => {
    setBuild(prev => ({
      ...prev,
      [category]: null
    }));
  };

  const handleClearBuild = () => {
    if(window.confirm('Are you sure you want to clear your entire cart?')) {
      setBuild(initialBuild);
      setIsCartOpen(false);
    }
  };

  // Helper for Checkout Page to force clear without confirmation
  const forceClearBuild = () => {
    setBuild(initialBuild);
    setIsCartOpen(false);
  };

  const buildCount = Object.values(build).filter(item => item !== null).length;

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar buildCount={buildCount} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<IntroPage />} />
          <Route 
            path="/store" 
            element={
              <StorePage 
                build={build} 
                onAdd={handleAddProduct} 
              />
            } 
          />
          <Route 
            path="/prebuilts" 
            element={
              <PrebuiltsPage 
                build={build} 
                onAdd={handleAddProduct} 
              />
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <CheckoutPage 
                build={build} 
                onClear={forceClearBuild} 
              />
            } 
          />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>

      <Footer />

      <CartSlideOver 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        build={build}
        onRemove={handleRemoveProduct}
        onClear={handleClearBuild}
      />
    </div>
  );
}
