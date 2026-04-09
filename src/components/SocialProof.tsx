import { motion } from 'motion/react';
import { Star, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah J.",
    role: "Verified Buyer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    text: "Honestly better than my $250 AirPods. The noise cancellation is unreal and they fit perfectly during my runs. Highly recommend!",
    rating: 5
  },
  {
    name: "Michael T.",
    role: "Verified Buyer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    text: "Battery life is insane. I charge the case maybe once a week. Sound quality is crisp with really deep bass. Best purchase this year.",
    rating: 5
  },
  {
    name: "Elena R.",
    role: "Verified Buyer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    text: "I was skeptical because of the price, but these blew me away. Seamless connection to my iPhone and the mic quality on calls is crystal clear.",
    rating: 5
  }
];

export default function SocialProof() {
  return (
    <section id="reviews" className="py-20 bg-apple-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-apple-dark mb-4">
            Loved by 12,000+ Customers
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <span className="text-xl font-bold text-apple-dark">4.9/5</span>
          </div>
          <p className="text-gray-500 font-medium">Based on verified customer reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-apple-dark">{testimonial.name}</h4>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-2xl font-medium text-gray-400 italic">
            "The best affordable alternative to premium brands." — TechRadar
          </p>
        </div>
      </div>
    </section>
  );
}
