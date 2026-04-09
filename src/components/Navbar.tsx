import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold tracking-tighter text-apple-dark">
              Aura<span className="text-apple-blue">Pods</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-apple-dark transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-apple-dark transition-colors">How it Works</a>
            <a href="#reviews" className="text-sm font-medium text-gray-600 hover:text-apple-dark transition-colors">Reviews</a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-apple-dark transition-colors">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="#checkout" className="px-5 py-2 bg-apple-dark hover:bg-black text-white rounded-full font-medium text-sm transition-colors">
              Buy Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <a href="#checkout" className="p-2 text-apple-dark">
              <ShoppingBag className="w-6 h-6" />
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-apple-dark"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-900 border-b border-gray-50">Features</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-900 border-b border-gray-50">How it Works</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-900 border-b border-gray-50">Reviews</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-900 border-b border-gray-50">FAQ</a>
              <a href="#checkout" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 mt-4 text-center bg-apple-blue text-white rounded-xl font-medium text-base">
                Buy Now - 50% Off
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
