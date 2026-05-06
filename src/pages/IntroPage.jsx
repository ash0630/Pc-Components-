import { FaLongArrowAltRight, FaDesktop } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function IntroPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-gaming-dark">
      <div className="absolute top-0 w-full p-6 flex justify-center items-center z-20">
        <div className="flex items-center gap-3">
          <FaDesktop className="text-gaming-neon text-4xl animate-pulse" />
          <span className="font-outfit font-black text-3xl tracking-widest text-white">
            NEXUS<span className="neon-text">RIGS</span>
          </span>
        </div>
      </div>

      <div className="w-full px-4 sm:px-8 relative z-10">
        <div className="text-center w-full mx-auto">
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 leading-tight">
            The Ultimate <br/> <span className="neon-text">Hardware Store</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Experience India's most advanced PC builder. Featuring smart compatibility checks, massive inventory, and real-time accurate pricing.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={() => navigate('/store')} 
              className="btn-primary flex items-center gap-3 text-xl px-12 py-5 uppercase tracking-wider"
            >
              Enter Store <FaLongArrowAltRight className="text-2xl" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative blurred blobs for background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-40 pointer-events-none z-0">
        <div className="absolute top-10 left-10 w-96 h-96 bg-gaming-neon rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gaming-purple rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}
