import { FaDesktop, FaWrench, FaShieldAlt, FaRocket } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <div className="w-full px-4 sm:px-8 py-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          About <span className="neon-text">Nexus Rigs</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          We are passionate gamers and hardware enthusiasts dedicated to providing the best custom PC building experience in India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" 
            alt="PC Building" 
            className="rounded-lg shadow-[0_0_30px_rgba(0,240,255,0.2)] border border-gaming-neon/30"
          />
        </div>
        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
          <p>
            Founded in 2024, Nexus Rigs started with a simple mission: to make high-end PC gaming accessible and intimidation-free. We saw too many gamers struggling with compatibility issues and overpriced pre-builts.
          </p>
          <p>
            Our intelligent Compatibility Engine ensures that every part you pick works flawlessly together. Whether you are building an entry-level 1080p machine or a monster 4K editing workstation, we've got you covered.
          </p>
          <p>
            We partner directly with top brands like ASUS, NVIDIA, AMD, and Corsair to bring you authentic components at competitive Indian market prices.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="glass-card p-8 text-center hover:-translate-y-2 transition-transform duration-300 hover:border-gaming-neon">
          <div className="w-16 h-16 bg-gaming-neon/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaDesktop className="text-3xl text-gaming-neon" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Premium Hardware</h3>
          <p className="text-gray-400 text-sm">Only the highest quality, authentic components from top-tier brands.</p>
        </div>

        <div className="glass-card p-8 text-center hover:-translate-y-2 transition-transform duration-300 hover:border-gaming-neon">
          <div className="w-16 h-16 bg-gaming-neon/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaWrench className="text-3xl text-gaming-neon" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Expert Assembly</h3>
          <p className="text-gray-400 text-sm">Our Pre-builts are assembled by veteran technicians with perfect cable management.</p>
        </div>

        <div className="glass-card p-8 text-center hover:-translate-y-2 transition-transform duration-300 hover:border-gaming-neon">
          <div className="w-16 h-16 bg-gaming-neon/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaShieldAlt className="text-3xl text-gaming-neon" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">3-Year Warranty</h3>
          <p className="text-gray-400 text-sm">Peace of mind with our comprehensive warranty on all pre-built systems.</p>
        </div>

        <div className="glass-card p-8 text-center hover:-translate-y-2 transition-transform duration-300 hover:border-gaming-neon">
          <div className="w-16 h-16 bg-gaming-neon/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaRocket className="text-3xl text-gaming-neon" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Fast Delivery</h3>
          <p className="text-gray-400 text-sm">Secure and insured shipping across all major pin codes in India.</p>
        </div>
      </div>
    </div>
  );
}
