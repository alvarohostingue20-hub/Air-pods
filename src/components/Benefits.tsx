import { motion } from 'motion/react';
import { VolumeX, Battery, Zap, Bluetooth, Ear, Music } from 'lucide-react';

const benefits = [
  {
    icon: <VolumeX className="w-8 h-8" />,
    title: "Active Noise Cancellation",
    description: "Block out the world and immerse yourself in pure, uninterrupted sound."
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: "30-Hour Battery Life",
    description: "Listen all day and night. Get up to 30 hours of playtime with the charging case."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Fast Charging",
    description: "In a rush? Just 10 minutes in the case gives you 2 hours of listening time."
  },
  {
    icon: <Bluetooth className="w-8 h-8" />,
    title: "Bluetooth 5.3",
    description: "Seamless, zero-latency connection that pairs instantly with any device."
  },
  {
    icon: <Ear className="w-8 h-8" />,
    title: "Ergonomic Comfort Fit",
    description: "Designed to fit perfectly and securely in any ear shape for all-day wear."
  },
  {
    icon: <Music className="w-8 h-8" />,
    title: "Crystal-Clear HD Sound",
    description: "Custom-built drivers deliver deep bass, clear mids, and crisp highs."
  }
];

export default function Benefits() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-apple-dark mb-6">
            Everything you need. <br />
            <span className="text-gray-400">Nothing you don't.</span>
          </h2>
          <p className="text-xl text-gray-500 font-light">
            We engineered AuraPods with the exact features you care about, stripping away the unnecessary fluff that drives up prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-apple-gray flex items-center justify-center text-apple-dark mb-6 group-hover:bg-apple-blue group-hover:text-white transition-colors duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-apple-dark mb-3">{benefit.title}</h3>
              <p className="text-gray-500 leading-relaxed max-w-xs">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
