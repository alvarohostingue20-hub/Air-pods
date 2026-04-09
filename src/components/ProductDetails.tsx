import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function ProductDetails() {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-apple-dark mb-4">
            The Details
          </h2>
          <p className="text-xl text-gray-500 font-light">
            Everything you need to know about your new favorite earbuds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-apple-dark mb-6 border-b border-gray-100 pb-4">Technical Specs</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex justify-between">
                <span className="font-medium">Bluetooth</span>
                <span>Version 5.3</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium">Battery (Buds)</span>
                <span>Up to 6 hours</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium">Battery (Case)</span>
                <span>Up to 24 hours</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium">Charging</span>
                <span>USB-C & Wireless</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium">Water Resistance</span>
                <span>IPX4 (Sweat/Rain)</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium">Weight</span>
                <span>4.2g per earbud</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-apple-dark mb-6 border-b border-gray-100 pb-4">Compatibility</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              AuraPods work seamlessly with any Bluetooth-enabled device. No apps required.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></div>
                <span>Apple iOS (iPhone, iPad)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></div>
                <span>Android Smartphones & Tablets</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></div>
                <span>Mac & Windows Computers</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></div>
                <span>Smart TVs with Bluetooth</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-apple-dark mb-6 border-b border-gray-100 pb-4">What's in the Box</h3>
            <div className="bg-apple-gray rounded-2xl p-6">
              <ul className="space-y-4 text-gray-700 font-medium">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-apple-blue"></div>
                  1x Pair of AuraPods
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-apple-blue"></div>
                  1x Wireless Charging Case
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-apple-blue"></div>
                  3x Silicone Ear Tips (S, M, L)
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-apple-blue"></div>
                  1x USB-C Charging Cable
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-apple-blue"></div>
                  1x Quick Start Guide
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
