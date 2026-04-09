import { motion } from 'motion/react';
import { ShieldCheck, Truck, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-apple-dark mb-6">
              Pro Sound. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">
                Zero Compromise.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto font-light">
              Experience crystal-clear audio, active noise cancellation, and all-day comfort. The premium wireless experience, without the premium price tag.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a href="#checkout" className="w-full sm:w-auto px-8 py-4 bg-apple-blue hover:bg-apple-blue-hover text-white rounded-full font-medium text-lg transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center">
              Buy Now - 50% Off
            </a>
            <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-apple-gray hover:bg-gray-200 text-apple-dark rounded-full font-medium text-lg transition-colors flex items-center justify-center">
              See Features
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 font-medium"
          >
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-green-500" />
              <span>Free Express Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <span>30-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span>4.9/5 (12,400+ Reviews)</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-16 max-w-5xl mx-auto px-4 relative"
      >
        <div className="aspect-video md:aspect-[21/9] relative rounded-3xl overflow-hidden shadow-2xl bg-apple-gray flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=2000&auto=format&fit=crop" 
            alt="Premium Wireless Earbuds" 
            className="object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
          {/* Overlay gradient for premium feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      </motion.div>
    </section>
  );
}
