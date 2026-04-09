import { motion } from 'motion/react';

export default function Showcase() {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Designed to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                turn heads.
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 font-light max-w-lg">
              AuraPods feature a sleek, minimalist design that looks as good as it sounds. The matte finish resists fingerprints, while the compact case slides effortlessly into any pocket.
            </p>
            <ul className="space-y-4 mb-10">
              {['Sweat & Water Resistant (IPX4)', 'Touch Controls on both earbuds', 'Premium Matte Finish', 'Ultra-lightweight (4g per bud)'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-apple-blue"></div>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#checkout" className="inline-flex px-8 py-4 bg-white text-black hover:bg-gray-200 rounded-full font-medium text-lg transition-colors">
              Get Yours Today
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-full bg-gradient-to-tr from-gray-900 to-gray-800 absolute inset-0 blur-3xl opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?q=80&w=1000&auto=format&fit=crop" 
              alt="AuraPods Design" 
              className="relative z-10 w-full h-auto rounded-3xl shadow-2xl object-cover aspect-[4/5] md:aspect-square"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
