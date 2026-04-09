/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Benefits from './components/Benefits';
import Showcase from './components/Showcase';
import HowItWorks from './components/HowItWorks';
import Comparison from './components/Comparison';
import OfferStack from './components/OfferStack';
import ProductDetails from './components/ProductDetails';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { ExitPopup, PurchaseToast } from './components/Popups';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-apple-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Benefits />
        <Showcase />
        <HowItWorks />
        <Comparison />
        <OfferStack />
        <ProductDetails />
        <FAQ />
      </main>
      <Footer />
      
      {/* Conversion Boosters */}
      <ExitPopup />
      <PurchaseToast />
    </div>
  );
}
