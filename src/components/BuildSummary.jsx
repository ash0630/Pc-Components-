import { FaTrash, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

export default function BuildSummary({ build, onRemove, onClear }) {
  const totalPrice = Object.values(build).reduce((sum, item) => {
    return sum + (item ? item.price : 0);
  }, 0);

  // Simple compatibility check
  let compatibilityStatus = { valid: true, message: "All components compatible" };
  
  if (build.CPU && build.Motherboard) {
    if (build.CPU.brand === 'Intel' && build.Motherboard.brand === 'AMD') {
      compatibilityStatus = { valid: false, message: "Incompatible: Intel CPU with AMD Motherboard" };
    } else if (build.CPU.brand === 'AMD' && build.Motherboard.brand === 'Intel') {
      compatibilityStatus = { valid: false, message: "Incompatible: AMD CPU with Intel Motherboard" };
    }
  }

  const isBuildEmpty = Object.values(build).every(item => item === null);

  return (
    <div className="glass-card sticky top-24 p-6 border-t-4 border-t-gaming-neon">
      <h2 className="text-2xl font-bold mb-6 flex items-center justify-between">
        Current Build
        {!isBuildEmpty && (
          <button 
            onClick={onClear}
            className="text-sm font-normal text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
          >
            <FaTrash className="text-xs" /> Clear All
          </button>
        )}
      </h2>

      {!isBuildEmpty && (
        <div className={`mb-6 p-3 rounded-lg flex items-start gap-3 text-sm ${compatibilityStatus.valid ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
          {compatibilityStatus.valid ? <FaCheckCircle className="mt-0.5 shrink-0" /> : <FaExclamationTriangle className="mt-0.5 shrink-0" />}
          <span>{compatibilityStatus.message}</span>
        </div>
      )}

      <div className="space-y-4 mb-6 max-h-[50vh] overflow-y-auto pr-2">
        {Object.entries(build).map(([category, item]) => (
          <div key={category} className="border-b border-gaming-border/50 pb-3 last:border-0">
            <div className="text-xs font-bold text-gray-500 uppercase mb-1">{category}</div>
            {item ? (
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="font-medium text-sm text-white line-clamp-2">{item.name}</div>
                  <div className="text-gaming-neon text-sm font-bold mt-1">${item.price.toFixed(2)}</div>
                </div>
                <button 
                  onClick={() => onRemove(category)}
                  className="text-gray-500 hover:text-red-500 transition-colors p-1"
                  title="Remove item"
                >
                  <FaTrash />
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-600 italic">No component selected</div>
            )}
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gaming-border">
        <div className="flex justify-between items-end mb-6">
          <span className="text-gray-400 font-medium">Total:</span>
          <span className="text-3xl font-bold neon-text">${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          className="w-full btn-primary py-3 flex justify-center items-center gap-2"
          disabled={isBuildEmpty || !compatibilityStatus.valid}
          style={{ opacity: (isBuildEmpty || !compatibilityStatus.valid) ? 0.5 : 1, cursor: (isBuildEmpty || !compatibilityStatus.valid) ? 'not-allowed' : 'pointer' }}
        >
          Checkout Build
        </button>
      </div>
    </div>
  );
}
