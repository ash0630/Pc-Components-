import { useState } from 'react';
import { FaDesktop, FaShoppingCart, FaBars, FaTimes, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Navbar({ buildCount, onOpenCart }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 glass-card border-b-0 border-x-0 rounded-none bg-gaming-dark/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="w-full px-4 sm:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <FaDesktop className="text-gaming-neon text-2xl group-hover:animate-pulse" />
            <span className="font-outfit font-bold text-xl tracking-wider text-white">
              NEXUS<span className="neon-text">RIGS</span>
            </span>
          </Link>
          
          {/* Search Bar (Amazon style) */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Search components..." 
                className="w-full bg-gaming-card border border-gaming-border rounded-lg py-2 pl-4 pr-10 text-white focus:outline-none focus:border-gaming-neon transition-colors"
              />
              <button className="absolute right-0 top-0 h-full px-4 text-gray-400 hover:text-gaming-neon transition-colors">
                <FaSearch />
              </button>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/store" className="text-gray-300 hover:text-gaming-neon transition-colors font-medium">Store</Link>
            <Link to="/prebuilts" className="text-gray-300 hover:text-gaming-neon transition-colors font-medium">Pre-Builts</Link>
            <Link to="/about" className="text-gray-300 hover:text-gaming-neon transition-colors font-medium">About</Link>
            
            <button 
              onClick={onOpenCart}
              className="relative cursor-pointer group flex items-center gap-2 bg-gaming-card border border-gaming-border px-4 py-2 rounded-lg hover:border-gaming-neon transition-colors"
            >
              <FaShoppingCart className="text-gray-300 group-hover:text-gaming-neon transition-colors" />
              <span className="text-sm font-bold text-white">Cart</span>
              {buildCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gaming-purple text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {buildCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={onOpenCart} className="relative">
              <FaShoppingCart className="text-gray-300 text-xl" />
              {buildCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gaming-purple text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {buildCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card absolute w-full border-t border-gaming-border">
          <div className="px-4 py-3 space-y-2">
            <div className="relative w-full mb-4">
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-black/50 border border-gaming-border rounded-lg py-2 pl-4 pr-10 text-white focus:outline-none focus:border-gaming-neon"
              />
            </div>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-gaming-neon block px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <Link to="/store" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-gaming-neon block px-3 py-2 rounded-md text-base font-medium">Store</Link>
            <Link to="/prebuilts" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-gaming-neon block px-3 py-2 rounded-md text-base font-medium">Pre-Builts</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-gaming-neon block px-3 py-2 rounded-md text-base font-medium">About</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
