import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, Heart, ShieldCheck, HelpCircle, Check, X, Award } from 'lucide-react';

export default function Pool() {
  const [showMembershipModal, setShowMembershipModal] = useState(false);

  const perks = [
    'Unlimited Pool Access (6:00 AM - 10:00 PM)',
    'Access to Heated Jacuzzi & Sauna Steam Rooms',
    'Complimentary Plush Towel & Premium Locker services',
    '15% Flat Discount at "The Heights" Fine Dining Restaurant',
    '2 Complimentary Guest Passes per month',
    'Priority bookings for Outdoor BBQ nights & Cabanas'
  ];

  return (
    <section id="pool" className="py-24 bg-stone-100 dark:bg-brand-dark text-stone-900 dark:text-brand-text relative overflow-hidden">
      <div className="absolute top-0 left-0 h-[400px] w-[400px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold flex items-center justify-center space-x-1.5">
            <Waves className="h-4 w-4 text-brand-gold" />
            <span>Aquatic Haven</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Our Luxury Swimming Pools
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Submerge in absolute luxury. Our climate-controlled pristine pool decks provide a gorgeous backdrop of Islamabad’s forests with specialized family lounges.
          </p>
        </div>

        {/* Layout split: visuals and description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Visual Grid */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            <div className="col-span-12 overflow-hidden rounded-none border border-white/5 shadow-md aspect-[16/9] group">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
                alt="Main Infinity Pool"
                className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 overflow-hidden rounded-none border border-white/5 shadow-sm aspect-[4/3] group">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
                alt="Kids pool splash deck"
                className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 overflow-hidden rounded-none border border-white/5 shadow-sm aspect-[4/3] group">
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
                alt="Sunset Poolside seating"
                className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Description & Club CTA */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              An Oasis of Family Comfort
            </h3>
            
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              Designed with 5-star resort specifications, our main **Family Pool** provides the perfect temperature-controlled aquatic escape, surrounded by luxury green forests. 
            </p>

            {/* Spec bullets */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs">
                <div className="h-5 w-5 bg-brand-green/30 rounded-none border border-brand-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] text-brand-gold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 dark:text-stone-100">Shallow Kids Water Area</h4>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Fully guarded shallow swimming section designed safely for toddlers and kids.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="h-5 w-5 bg-brand-green/30 rounded-none border border-brand-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] text-brand-gold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 dark:text-stone-100">Bespoke Poolside Lounges</h4>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Cozy modern sun loungers, umbrella shades, and cabanas with refreshments call buttons.</p>
                </div>
              </div>
            </div>

            {/* Club Membership CTA Box */}
            <div className="bg-white dark:bg-brand-card border border-stone-200/50 dark:border-white/5 p-6 rounded-none shadow-sm text-left">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-gold">
                    Bani Gala Club Elite
                  </span>
                  <h4 className="font-serif text-lg font-bold mt-0.5">Resort Club Membership</h4>
                </div>
                <Waves className="h-5 w-5 text-brand-gold animate-pulse" />
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-2 leading-relaxed font-light">
                Secure year-round access to pool facilities, luxury thermal spa rooms, and fine dining privilege discounts.
              </p>
              <button
                onClick={() => setShowMembershipModal(true)}
                className="mt-4 w-full bg-brand-gold hover:bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] py-3.5 rounded-none transition shadow cursor-pointer"
              >
                View Membership Plans
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Membership Info Modal */}
      <AnimatePresence>
        {showMembershipModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMembershipModal(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md overflow-hidden rounded-none bg-stone-100 text-stone-900 shadow-2xl dark:bg-brand-card dark:text-brand-text p-6 sm:p-8 text-left border border-white/5"
            >
              <button
                onClick={() => setShowMembershipModal(false)}
                className="absolute top-4 right-4 rounded-none bg-stone-200/50 p-1.5 text-stone-700 hover:bg-stone-200 dark:bg-brand-dark dark:text-stone-300 dark:hover:bg-brand-green/40 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-brand-gold">
                  <Award className="h-5 w-5" />
                  <span className="text-xs uppercase font-bold tracking-[0.2em]">Bani Gala Club Elite</span>
                </div>
                <h3 className="font-serif text-2xl font-bold tracking-tight">Luxury Pool & Spa Pass</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed font-light">
                  Enjoy absolute recreation privilege. Sign up for our seasonal membership cards and make Mountain View Resort your secondary luxury backyard.
                </p>

                {/* Benefits List */}
                <div className="space-y-2.5 pt-3 border-t border-stone-200 dark:border-white/5">
                  <span className="text-[10px] uppercase font-bold text-brand-gold tracking-[0.1em]">Membership Perks</span>
                  <div className="space-y-1.5">
                    {perks.map((p, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs">
                        <Check className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                        <span className="text-stone-600 dark:text-stone-300">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Options */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="bg-stone-200/60 dark:bg-brand-dark p-3.5 rounded-none border border-stone-300/40 dark:border-white/5 text-center">
                    <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Monthly Tier</span>
                    <span className="font-serif font-bold text-base block text-brand-gold mt-1">Rs. 15,000</span>
                    <span className="text-[9px] text-stone-500 mt-0.5 block">Per Individual</span>
                  </div>
                  <div className="bg-brand-green/20 dark:bg-brand-green/30 p-3.5 rounded-none border border-brand-gold/15 text-center relative overflow-hidden">
                    <span className="absolute top-0 right-0 bg-brand-gold text-black text-[7px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-none border-b border-l border-white/10">Save 33%</span>
                    <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Annual VIP</span>
                    <span className="font-serif font-bold text-base block text-brand-gold mt-1">Rs. 120,000</span>
                    <span className="text-[9px] text-stone-500 mt-0.5 block">Per Individual</span>
                  </div>
                </div>

                <div className="pt-4 mt-2">
                  <a
                    href="https://wa.me/923005314401?text=Hi,%20I%20am%20interested%20in%20the%20Mountain%20View%20Resort%20Pool%20and%20Spa%20Club%20Membership.%20Could%20you%20please%20guide%20me%20about%20the%20sign-up%20process?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-gold hover:bg-white text-black rounded-none py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition duration-300 flex items-center justify-center space-x-1 shadow cursor-pointer"
                  >
                    <span>Connect with Registrar</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
