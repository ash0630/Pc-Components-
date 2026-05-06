import { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function StorePage({ build, onAdd }) {
  const categories = Object.keys(products);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  // Compatibility Engine
  const checkCompatibility = (category, product) => {
    let isCompatible = true;
    let message = '';

    if (category === 'Motherboard') {
      // Check against selected CPU
      if (build.CPU) {
        if (build.CPU.socket !== product.socket) {
          isCompatible = false;
          message = `Requires ${build.CPU.socket} motherboard`;
        }
      }
      // Check against selected RAM
      if (build.RAM && isCompatible) {
        if (build.RAM.ramType !== product.ramType && product.ramType !== 'BOTH' && build.RAM.ramType !== 'BOTH') {
          isCompatible = false;
          message = `Requires ${build.RAM.ramType} motherboard`;
        }
      }
    }

    if (category === 'CPU') {
      // Check against selected Motherboard
      if (build.Motherboard) {
        if (build.Motherboard.socket !== product.socket) {
          isCompatible = false;
          message = `Requires ${build.Motherboard.socket} CPU`;
        }
      }
    }

    if (category === 'RAM') {
       // Check against selected Motherboard
       if (build.Motherboard) {
         if (build.Motherboard.ramType !== product.ramType && build.Motherboard.ramType !== 'BOTH') {
           isCompatible = false;
           message = `Motherboard only supports ${build.Motherboard.ramType}`;
         }
       }
       // Check against selected CPU (some CPUs only support DDR5 now, but we simplified logic in products.js)
       if (build.CPU && isCompatible) {
          if (build.CPU.ramType !== product.ramType && build.CPU.ramType !== 'BOTH') {
            isCompatible = false;
            message = `CPU only supports ${build.CPU.ramType}`;
          }
       }
    }

    return { isCompatible, message };
  };

  return (
    <div className="w-full px-4 sm:px-8 py-8">
      
      {/* Page Header */}
      <div className="mb-8 border-b border-gaming-border pb-4">
        <h1 className="text-3xl font-bold font-outfit">Component <span className="neon-text">Store</span></h1>
        <p className="text-gray-400 mt-2">Select parts for your custom build. We'll automatically check compatibility.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar (Categories & Filters) */}
        <div className="w-full md:w-64 shrink-0">
          <div className="glass-card p-4 sticky top-24">
            <h3 className="font-bold text-lg mb-4 uppercase tracking-wider text-gaming-neon">Categories</h3>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center justify-between ${
                      activeCategory === cat 
                        ? 'bg-gaming-neon text-gaming-dark font-bold' 
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {cat}
                    {build[cat] && (
                      <span className={`w-2 h-2 rounded-full ${activeCategory === cat ? 'bg-gaming-dark' : 'bg-gaming-neon'}`}></span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-gaming-border/50">
              <h3 className="font-bold text-sm mb-4 uppercase text-gray-500">Compatibility Check</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Our engine automatically dims components that are incompatible with items already in your cart. Look for the <span className="text-red-400">red warning sign</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Main Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold">{activeCategory}</h2>
            <span className="text-gray-400 text-sm">{products[activeCategory].length} products found</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products[activeCategory].map(product => {
              const { isCompatible, message } = checkCompatibility(activeCategory, product);
              const isAdded = build[activeCategory]?.id === product.id;
              
              return (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  isAdded={isAdded}
                  onAdd={(p) => onAdd(activeCategory, p)}
                  isCompatible={isCompatible}
                  compatibilityMessage={message}
                />
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
