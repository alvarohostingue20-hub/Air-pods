import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell } from 'lucide-react';

export function ExitPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasTriggered) {
        setIsVisible(true);
        setHasTriggered(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative"
          >
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-8 md:p-10 text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">Wait!</span>
              </div>
              <h3 className="text-3xl font-bold text-apple-dark mb-4">Don't leave empty-handed.</h3>
              <p className="text-gray-500 mb-8 text-lg">
                Take an <strong className="text-apple-dark">EXTRA 10% OFF</strong> your entire order today. Use code <span className="bg-gray-100 px-2 py-1 rounded font-mono font-bold text-apple-dark">EXTRA10</span> at checkout.
              </p>
              
              <a 
                href="#checkout" 
                onClick={() => setIsVisible(false)}
                className="block w-full py-4 bg-apple-blue hover:bg-apple-blue-hover text-white rounded-2xl font-bold text-lg transition-colors mb-4"
              >
                Apply Discount & Checkout
              </a>
              <button 
                onClick={() => setIsVisible(false)}
                className="text-sm font-medium text-gray-400 hover:text-gray-600"
              >
                No thanks, I prefer paying full price
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const names = ["James", "Sarah", "Michael", "Emma", "David", "Olivia", "Daniel", "Sophia"];
const locations = ["New York", "London", "Sydney", "Toronto", "Los Angeles", "Chicago", "Miami"];

export function PurchaseToast() {
  const [toast, setToast] = useState<{ name: string; location: string; time: number } | null>(null);

  useEffect(() => {
    // Show first toast after 5 seconds
    const initialTimer = setTimeout(() => {
      showRandomToast();
    }, 5000);

    return () => clearTimeout(initialTimer);
  }, []);

  const showRandomToast = () => {
    const name = names[Math.floor(Math.random() * names.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    const time = Math.floor(Math.random() * 15) + 1;
    
    setToast({ name, location, time });

    // Hide after 4 seconds
    setTimeout(() => {
      setToast(null);
      
      // Schedule next toast between 15-30 seconds
      setTimeout(() => {
        showRandomToast();
      }, Math.random() * 15000 + 15000);
    }, 4000);
  };

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 left-6 z-50 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 max-w-sm"
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-apple-blue shrink-0">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm text-gray-800 font-medium">
              <span className="font-bold">{toast.name}</span> in {toast.location}
            </p>
            <p className="text-xs text-gray-500">
              Purchased AuraPods Premium • {toast.time} min ago
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
