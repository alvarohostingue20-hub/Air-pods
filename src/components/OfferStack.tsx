import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Gift, Shield, Truck, Clock } from 'lucide-react';

export default function OfferStack() {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <section id="checkout" className="py-24 bg-apple-dark text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-apple-blue/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 font-semibold text-sm mb-6 border border-red-500/30">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              Limited Time Offer
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Claim your 50% discount today.
            </h2>
            <p className="text-xl text-gray-400 mb-8 font-light">
              Join 12,000+ happy listeners. Order now and get our premium bundle absolutely free.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <Gift className="w-8 h-8 text-apple-blue" />
                <div>
                  <h4 className="font-bold text-lg">FREE Silicone Case</h4>
                  <p className="text-sm text-gray-400">Value: $15.00</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <Truck className="w-8 h-8 text-apple-blue" />
                <div>
                  <h4 className="font-bold text-lg">FREE Express Shipping</h4>
                  <p className="text-sm text-gray-400">Value: $9.99</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <Shield className="w-8 h-8 text-apple-blue" />
                <div>
                  <h4 className="font-bold text-lg">30-Day Guarantee</h4>
                  <p className="text-sm text-gray-400">Love them or your money back.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white text-apple-dark p-8 md:p-10 rounded-3xl shadow-2xl relative"
          >
            <div className="absolute -top-4 -right-4 bg-red-500 text-white font-bold px-4 py-2 rounded-full shadow-lg transform rotate-12">
              Save $50!
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">AuraPods Premium</h3>
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-gray-400 line-through text-2xl">$99.99</span>
                <span className="text-5xl font-bold text-apple-dark">$49.99</span>
              </div>
              <p className="text-green-600 font-medium text-sm">In Stock & Ready to Ship</p>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-600 font-semibold">
                <Clock className="w-5 h-5" />
                <span>Offer ends in:</span>
              </div>
              <div className="text-red-600 font-bold text-xl font-mono">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
            </div>

            <button className="w-full py-5 bg-apple-blue hover:bg-apple-blue-hover text-white rounded-2xl font-bold text-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-500/30 mb-4 flex items-center justify-center gap-2">
              Buy Now - Secure Checkout
            </button>
            
            <div className="flex items-center justify-center gap-4 text-xs text-gray-400 font-medium">
              <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Secure 256-bit SSL</span>
              <span>•</span>
              <span>Apple Pay / GPay / Cards</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
