import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Open the Case",
    description: "Simply open the AuraPods case near your device."
  },
  {
    number: "02",
    title: "Auto-Connect",
    description: "They instantly pair with your phone via Bluetooth 5.3."
  },
  {
    number: "03",
    title: "Enjoy Music",
    description: "Put them in and experience immersive, crystal-clear audio."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-apple-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-apple-dark mb-4">
            Effortless Magic.
          </h2>
          <p className="text-xl text-gray-500 font-light">
            No complicated setup. Just pure convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-0 transform -translate-y-1/2"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center bg-white p-10 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 rounded-full bg-apple-dark text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-apple-dark mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
