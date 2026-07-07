import { useState, FormEvent } from 'react';
import { Compass, Mail, Phone, MapPin, Facebook, Instagram, Twitter, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const footerLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About Resort', target: 'about' },
    { label: 'Luxury Rooms', target: 'rooms' },
    { label: 'Grand Restaurant', target: 'restaurant' },
    { label: 'Swimming Pools', target: 'pool' },
    { label: 'Bespoke Events', target: 'events' },
    { label: 'Photo Gallery', target: 'gallery' },
    { label: 'Contact Office', target: 'contact' },
  ];

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#0a0c0b] text-brand-text pt-20 pb-10 border-t border-white/5 relative overflow-hidden text-left">
      {/* Decorative vector */}
      <div className="absolute top-0 left-0 h-[200px] w-[200px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              onClick={() => handleScrollTo('home')}
              className="flex flex-col items-start cursor-pointer text-left animate-none"
            >
              <span className="font-serif text-xl font-bold tracking-[0.1em] uppercase text-brand-gold">
                Mountain View
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-stone-500">
                Resort • Bani Gala Islamabad
              </span>
            </button>
            <p className="text-[11px] text-stone-400 leading-relaxed font-light">
              Experience the absolute convergence of Rawal Lake mountain ranges and luxury 5-star service. We provide premium suites, dining specials, and tailored family event lawns on Imran Khan Road.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-brand-card hover:bg-brand-gold rounded-none border border-white/5 text-stone-400 hover:text-black transition">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-brand-card hover:bg-brand-gold rounded-none border border-white/5 text-stone-400 hover:text-black transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-brand-card hover:bg-brand-gold rounded-none border border-white/5 text-stone-400 hover:text-black transition">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-stone-300">Quick Links</h4>
            <div className="grid grid-cols-1 gap-2 text-[11px] text-stone-400">
              {footerLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleScrollTo(link.target)}
                  className="hover:text-brand-gold transition cursor-pointer text-left py-0.5"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-stone-300">Resort Contacts</h4>
            <div className="space-y-3 text-[11px] text-stone-400">
              <div className="flex items-start space-x-2">
                <Phone className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <a href="tel:+923005314401" className="hover:text-brand-gold font-mono">+92 300 5314401</a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <span>Imran Khan Road, Bani Gala, Islamabad, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-stone-300">Newsletter</h4>
            <p className="text-[11px] text-stone-400 font-light leading-relaxed">
              Subscribe to receive updates about seasonal promotions, luxury club discount invites, and event blueprints.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-brand-dark border border-white/5 rounded-none py-3 px-4 pr-10 text-[11px] text-[#f5f5f0] placeholder-stone-500 outline-none focus:ring-1 focus:ring-brand-gold"
              />
              <button
                type="submit"
                className="absolute right-1 top-1.5 bg-brand-gold hover:bg-white text-black rounded-none p-1.5 transition cursor-pointer"
              >
                {subscribed ? <Check className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            </form>
            {subscribed && (
              <span className="text-[9px] text-brand-gold block mt-1 animate-pulse">✓ Thank you. You are logged!</span>
            )}
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-stone-500">
          <span>&copy; {new Date().getFullYear()} Mountain View Resort Bani Gala. All Rights Reserved.</span>
          <div className="flex space-x-4">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">Terms & Conditions</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
