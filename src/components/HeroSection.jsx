import { FaLongArrowAltRight } from 'react-icons/fa';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Build Your <span className="neon-text">Ultimate</span> Machine
          </h1>
          <p className="text-xl text-gray-400 mb-10">
            Select premium components to craft the perfect gaming rig. 
            Experience next-level performance and breathtaking aesthetics.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#build" className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
              Start Building <FaLongArrowAltRight />
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative blurred blobs for background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-30 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gaming-neon rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gaming-purple rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}
