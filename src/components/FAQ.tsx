import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do they work with iPhone and Android?",
    answer: "Yes! AuraPods use Bluetooth 5.3 technology, making them fully compatible with all Bluetooth-enabled devices, including iOS, Android, Windows, and Mac."
  },
  {
    question: "How long does shipping take?",
    answer: "We offer free express shipping. Orders typically arrive within 3-5 business days depending on your location. You will receive a tracking number as soon as your order ships."
  },
  {
    question: "What is the return policy?",
    answer: "We offer a 30-Day Money-Back Guarantee. If you're not completely satisfied with your AuraPods, simply return them within 30 days for a full refund, no questions asked."
  },
  {
    question: "Is the noise cancellation actually good?",
    answer: "Absolutely. Our Active Noise Cancellation (ANC) technology uses outward-facing microphones to detect external sounds, which your AuraPods then counter with equal anti-noise, cancelling the external sound before you hear it."
  },
  {
    question: "Can I use just one earbud at a time?",
    answer: "Yes, you can use either the left or right earbud independently for calls or music while the other stays in the charging case."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-apple-gray">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-apple-dark mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-lg text-apple-dark">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
