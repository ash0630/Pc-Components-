import { FaCheck, FaShoppingCart } from 'react-icons/fa';
import { formatINR } from '../utils/currency';

export default function PrebuiltCard({ prebuilt, onAdd, isAdded }) {
  return (
    <div className="glass-card group flex flex-col overflow-hidden transition-all duration-300 hover:border-gaming-neon hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden bg-black/40 p-4 flex items-center justify-center">
        <img 
          src={prebuilt.image} 
          alt={prebuilt.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark to-transparent opacity-80"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-sm font-bold text-gaming-neon uppercase tracking-wider mb-1">{prebuilt.tier}</div>
          <h3 className="font-extrabold text-2xl text-white drop-shadow-md">{prebuilt.name}</h3>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col relative z-20">
        <h4 className="text-gray-400 font-bold text-sm mb-3 uppercase tracking-wide">Included Components</h4>
        <ul className="text-sm text-gray-300 mb-6 flex-1 space-y-2">
          {prebuilt.specs.map((spec, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gaming-purple mt-1.5 shrink-0"></span>
              <span>{spec}</span>
            </li>
          ))}
        </ul>
        
        <div className="flex items-end justify-between mt-auto pt-4 border-t border-gaming-border">
          <div>
            <div className="text-xs text-gray-500 mb-1">Total Price</div>
            <span className="font-bold text-3xl neon-text">{formatINR(prebuilt.price)}</span>
          </div>
          <button 
            onClick={() => onAdd(prebuilt)}
            disabled={isAdded}
            className={`flex items-center gap-2 font-bold py-3 px-5 rounded-lg transition-all ${
              isAdded 
                ? 'bg-green-500/20 text-green-500 border border-green-500/50 cursor-default' 
                : 'bg-gaming-dark border border-gaming-neon text-gaming-neon hover:bg-gaming-neon hover:text-gaming-dark hover:shadow-[0_0_15px_rgba(0,240,255,0.5)]'
            }`}
          >
            {isAdded ? <><FaCheck /> Added</> : <><FaShoppingCart /> Buy Now</>}
          </button>
        </div>
      </div>
    </div>
  );
}
