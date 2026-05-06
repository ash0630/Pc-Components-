import { FaTwitter, FaDiscord, FaYoutube, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-gaming-border mt-20 bg-gaming-dark/80 backdrop-blur-md">
      <div className="w-full px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-outfit font-bold text-2xl tracking-wider text-white">
                NEXUS<span className="neon-text">RIGS</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              The ultimate destination for premium custom gaming PCs. Build your dream machine with the latest components.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors"><FaTwitter className="text-2xl" /></a>
              <a href="#" className="text-gray-400 hover:text-gaming-purple transition-colors"><FaDiscord className="text-2xl" /></a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors"><FaYoutube className="text-2xl" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaGithub className="text-2xl" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Custom Builder</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Pre-Built PCs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Components</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Accessories</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Warranty</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gaming-neon transition-colors">Track Order</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gaming-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Nexus Rigs. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-white text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
