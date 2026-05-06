import { Link } from 'react-router-dom';
import { FaTimes, FaTrash } from 'react-icons/fa';
import { formatINR } from '../utils/currency';

export default function CartSlideOver({ isOpen, onClose, build, onRemove, onClear }) {
  const buildEntries = Object.entries(build).filter(([_, item]) => item !== null);
  
  const subtotal = buildEntries.reduce((sum, [_, item]) => sum + item.price, 0);
  const gst = subtotal * 0.18; // 18% GST typical for electronics in India
  const total = subtotal + gst;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-over panel */}
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-gaming-dark border-l border-gaming-border shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="px-6 py-4 border-b border-gaming-border flex items-center justify-between bg-gaming-card">
            <h2 className="text-2xl font-bold font-outfit">Your Build <span className="neon-text">Cart</span></h2>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {buildEntries.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <p>Your cart is empty.</p>
                <Link to="/store" onClick={onClose} className="text-gaming-neon hover:underline mt-2 inline-block">Start building your PC</Link>
              </div>
            ) : (
              buildEntries.map(([category, item]) => (
                <div key={category} className="flex gap-4">
                  <div className="w-20 h-20 bg-white/5 rounded-md p-2 flex items-center justify-center shrink-0 border border-white/10">
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain mix-blend-screen" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-gaming-purple uppercase mb-1">{category}</div>
                      <h4 className="font-bold text-sm text-white line-clamp-2 leading-tight">{item.name}</h4>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-gaming-neon font-bold text-sm">{formatINR(item.price)}</span>
                      <button 
                        onClick={() => onRemove(category)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary */}
          {buildEntries.length > 0 && (
            <div className="border-t border-gaming-border p-6 bg-gaming-card">
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-white">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>GST (18%)</span>
                  <span className="font-medium text-white">{formatINR(gst)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-white/10">
                  <span>Total</span>
                  <span className="neon-text">{formatINR(total)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={onClear}
                  className="px-4 py-3 rounded-lg border border-red-500/50 text-red-500 hover:bg-red-500/10 font-bold transition-colors"
                >
                  Clear
                </button>
                <Link 
                  to="/checkout"
                  onClick={onClose}
                  className="flex-1 btn-primary py-3 flex items-center justify-center text-center"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
