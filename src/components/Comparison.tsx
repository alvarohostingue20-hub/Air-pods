import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export default function Comparison() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-apple-dark mb-4">
            Why pay more?
          </h2>
          <p className="text-xl text-gray-500 font-light">
            See how AuraPods stack up against the leading $250 competitor.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
            <div className="p-6 font-semibold text-gray-500 flex items-center">Feature</div>
            <div className="p-6 text-center border-l border-gray-100">
              <span className="block text-sm text-gray-500 mb-1">Leading Brand</span>
              <span className="block font-bold text-lg text-apple-dark">"Pro" Earbuds</span>
            </div>
            <div className="p-6 text-center border-l border-gray-100 bg-blue-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-apple-blue text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Best Value</div>
              <span className="block text-sm text-apple-blue font-medium mb-1">Our Product</span>
              <span className="block font-bold text-lg text-apple-dark">AuraPods</span>
            </div>
          </div>

          {[
            { feature: "Price", competitor: "$249.00", us: "$49.99 (Today)", isHighlight: true },
            { feature: "Active Noise Cancellation", competitor: true, us: true },
            { feature: "Battery Life (with case)", competitor: "24 Hours", us: "30 Hours" },
            { feature: "Bluetooth Version", competitor: "5.0", us: "5.3" },
            { feature: "Water Resistance", competitor: "IPX4", us: "IPX4" },
            { feature: "Wireless Charging Case", competitor: true, us: true },
            { feature: "Warranty", competitor: "1 Year", us: "1 Year + 30-Day Guarantee" },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
              <div className="p-4 md:p-6 text-sm md:text-base font-medium text-gray-700 flex items-center">
                {row.feature}
              </div>
              <div className="p-4 md:p-6 text-center border-l border-gray-100 flex items-center justify-center text-gray-500">
                {typeof row.competitor === 'boolean' ? (
                  row.competitor ? <Check className="w-5 h-5 text-gray-400 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />
                ) : (
                  <span className={row.isHighlight ? "line-through" : ""}>{row.competitor}</span>
                )}
              </div>
              <div className="p-4 md:p-6 text-center border-l border-gray-100 bg-blue-50/30 flex items-center justify-center font-bold text-apple-dark">
                {typeof row.us === 'boolean' ? (
                  row.us ? <Check className="w-6 h-6 text-apple-blue mx-auto" /> : <X className="w-6 h-6 text-red-500 mx-auto" />
                ) : (
                  <span className={row.isHighlight ? "text-apple-blue text-xl" : ""}>{row.us}</span>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
