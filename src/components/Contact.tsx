import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Compass, CheckCircle, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending inquiry to Bani Gala Desk
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-stone-100 dark:bg-brand-dark text-stone-900 dark:text-brand-text relative overflow-hidden">
      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold flex items-center justify-center space-x-1.5">
            <Compass className="h-4 w-4 text-brand-gold" />
            <span>Connect with us</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Start Your Mountain Escape
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Ready to plan? Drop our reservations desk a line below or reach out directly on WhatsApp/Phone. We look forward to hosting your luxury retreat in Islamabad.
          </p>
        </div>

        {/* Form and Contact Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold tracking-tight">The Resort Office</h3>
              <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed font-light">
                Our front desk is active round-the-clock to manage stays, table bookings, event blueprints, and local helicopter/car valet coordinates.
              </p>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-start space-x-3.5 text-xs">
                  <div className="p-3 bg-brand-green/30 border border-brand-gold/15 rounded-none text-brand-gold shrink-0">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-400 block font-bold tracking-wider">Phone Booking Desk</span>
                    <a href="tel:+923005314401" className="font-semibold text-stone-900 dark:text-stone-100 hover:text-brand-gold transition text-sm">
                      +92 300 5314401
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-3.5 text-xs">
                  <div className="p-3 bg-brand-green/30 border border-brand-gold/15 rounded-none text-brand-gold shrink-0">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-400 block font-bold tracking-wider">Resort Electronic Mail</span>
                    <a href="mailto:info@mountainviewresort.com" className="font-semibold text-stone-900 dark:text-stone-100 hover:text-brand-gold transition text-sm">
                      info@mountainviewresort.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-3.5 text-xs">
                  <div className="p-3 bg-brand-green/30 border border-brand-gold/15 rounded-none text-brand-gold shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-400 block font-bold tracking-wider">Physical Address</span>
                    <span className="font-semibold text-stone-900 dark:text-stone-100 leading-relaxed text-sm">
                      Imran Khan Road, Bani Gala, Islamabad, Pakistan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-[220px] rounded-none overflow-hidden border border-white/5 shadow-inner mt-4 relative">
              <iframe
                title="Mountain View Resort Bani Gala Location Map"
                src="https://maps.google.com/maps?q=Mountain%20View%20Resort,%20Imran%20Khan%20Road,%20Bani%20Gala,%20Islamabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Inquiry Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-brand-card border border-stone-200/50 dark:border-white/5 p-6 sm:p-10 rounded-none shadow-md">
            <h4 className="font-serif text-xl sm:text-2xl font-bold tracking-tight mb-2">Send Private Inquiry</h4>
            <p className="text-xs text-stone-500 mb-6 font-light">Provide correct details so we can align our concierge desks accordingly.</p>

            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center space-y-4"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-none bg-brand-green/30 border border-brand-gold/25 text-brand-gold">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h5 className="font-serif text-xl font-bold">Inquiry Forwarded!</h5>
                  <p className="text-xs text-stone-600 dark:text-stone-300 max-w-sm mx-auto leading-relaxed">
                    Thank you. Your inquiry has been secured by the Bani Gala front desk database. A luxury hosting specialist will review and reach out immediately.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="bg-brand-gold hover:bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-3.5 rounded-none transition cursor-pointer"
                  >
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Maaz Ali"
                      className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-3 text-stone-900 dark:text-stone-100 outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="maaz@example.com"
                        className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-3 text-stone-900 dark:text-stone-100 outline-none focus:ring-1 focus:ring-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 5314401"
                        className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-3 text-stone-900 dark:text-stone-100 outline-none focus:ring-1 focus:ring-brand-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1">Your Message *</label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please let us know if you require airport shuttle arrangements, early check-in, or package deals."
                      rows={4}
                      className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-3 text-stone-900 dark:text-stone-100 outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-gold hover:bg-white disabled:opacity-50 text-black font-bold uppercase py-3.5 rounded-none transition tracking-[0.2em] text-[10px] shadow flex items-center justify-center space-x-2 cursor-pointer hover:scale-[1.01]"
                  >
                    <span>{isSubmitting ? 'Sending Request...' : 'Transmit Inquiry'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
