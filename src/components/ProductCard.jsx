import { FaPlus, FaCheck, FaBan } from 'react-icons/fa';
import { formatINR } from '../utils/currency';

export default function ProductCard({ product, onAdd, isAdded, isCompatible = true, compatibilityMessage = '' }) {
  return (
    <div className={`glass-card group flex flex-col overflow-hidden transition-all duration-300 relative
      ${!isCompatible && !isAdded ? 'opacity-50 grayscale hover:grayscale-0 focus-within:grayscale-0' : 'hover:border-gaming-neon hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:-translate-y-1'}
    `}>
      {/* Incompatible Overlay Warning */}
      {!isCompatible && !isAdded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 text-center backdrop-blur-sm">
          <FaBan className="text-red-500 text-3xl mb-2" />
          <p className="text-white text-sm font-bold">{compatibilityMessage}</p>
        </div>
      )}

      <div className="relative h-48 overflow-hidden bg-white/5 p-4 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full max-w-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {isAdded && (
          <div className="absolute top-2 right-2 bg-green-500 text-white p-1.5 rounded-full shadow-lg z-20">
            <FaCheck className="text-sm" />
          </div>
        )}
      </div>
      
      <div className="p-5 flex-1 flex flex-col relative z-20">
        <div className="text-xs font-bold text-gaming-purple mb-1 uppercase tracking-wider">{product.brand}</div>
        <h3 className="font-bold text-lg leading-tight mb-2 text-white group-hover:text-gaming-neon transition-colors line-clamp-2">{product.name}</h3>
        
        <ul className="text-sm text-gray-400 mb-4 flex-1 space-y-1">
          {product.specs.map((spec, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-gaming-neon inline-block shrink-0"></span>
              <span className="truncate">{spec}</span>
            </li>
          ))}
        </ul>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gaming-border">
          <span className="font-bold text-xl">{formatINR(product.price)}</span>
          <button 
            onClick={() => onAdd(product)}
            disabled={isAdded || !isCompatible}
            className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
              isAdded 
                ? 'bg-green-500/20 text-green-500 border border-green-500/50 cursor-default' 
                : !isCompatible 
                  ? 'bg-red-500/20 text-red-500 border border-red-500/50 cursor-not-allowed'
                  : 'bg-gaming-dark border border-gaming-neon text-gaming-neon hover:bg-gaming-neon hover:text-gaming-dark hover:shadow-[0_0_10px_rgba(0,240,255,0.5)]'
            }`}
            aria-label={isAdded ? "Added to build" : "Add to build"}
          >
            {isAdded ? <FaCheck /> : !isCompatible ? <FaBan /> : <FaPlus />}
          </button>
        </div>
      </div>
    </div>
  );
}
