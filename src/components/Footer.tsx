export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tighter text-apple-dark mb-4 block">
              Aura<span className="text-apple-blue">Pods</span>
            </a>
            <p className="text-gray-500 max-w-sm mb-6">
              Premium wireless audio without the premium price tag. Designed for those who demand the best in sound and style.
            </p>
            <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
              <span>support@aurapods.co</span>
              <span>•</span>
              <span>1-800-AURA-POD</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-apple-dark mb-4">Quick Links</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#features" className="hover:text-apple-blue transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-apple-blue transition-colors">How it Works</a></li>
              <li><a href="#reviews" className="hover:text-apple-blue transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-apple-blue transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-apple-dark mb-4">Legal</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-apple-blue transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-apple-blue transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-apple-blue transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-apple-blue transition-colors">Shipping Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} AuraPods. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Secure Checkout</span>
            <div className="flex gap-2">
              {/* Placeholder for payment icons */}
              <div className="w-8 h-5 bg-gray-200 rounded"></div>
              <div className="w-8 h-5 bg-gray-200 rounded"></div>
              <div className="w-8 h-5 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
