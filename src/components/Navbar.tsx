import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, Briefcase, ChevronRight, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenHistory: () => void;
  bookingCount: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Navbar({
  onOpenBooking,
  onOpenHistory,
  bookingCount,
  isDarkMode,
  onToggleDarkMode,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Determine active section
      const sections = ['home', 'about', 'rooms', 'amenities', 'restaurant', 'pool', 'events', 'gallery', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Rooms', target: 'rooms' },
    { label: 'Restaurant', target: 'restaurant' },
    { label: 'Pool', target: 'pool' },
    { label: 'Events', target: 'events' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleScrollTo = (targetId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-stone-100/90 dark:bg-brand-dark/95 backdrop-blur-md border-b border-stone-200/50 dark:border-white/5 py-4 shadow-lg'
            : 'bg-gradient-to-b from-black/70 via-black/40 to-transparent py-6 text-white'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <button
            onClick={() => handleScrollTo('home')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 border border-brand-gold flex items-center justify-center rotate-45 transition-colors duration-300 group-hover:border-white shrink-0">
              <span className="-rotate-45 text-[10px] font-bold tracking-widest text-brand-gold transition-colors duration-300 group-hover:text-white">MVR</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-sm sm:text-base tracking-[0.2em] uppercase transition duration-300 ${
                scrolled ? 'text-stone-900 dark:text-brand-text' : 'text-stone-100 group-hover:text-brand-gold'
              }`}>
                Mountain View
              </span>
              <span className={`text-[8px] uppercase tracking-[0.15em] font-mono -mt-1 flex items-center gap-1 ${
                scrolled ? 'text-stone-500 dark:text-stone-400' : 'text-stone-300'
              }`}>
                <MapPin className="h-2.5 w-2.5 inline text-brand-gold" />
                <span>Bani Gala, Islamabad</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleScrollTo(link.target)}
                className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer py-1 relative ${
                  scrolled
                    ? activeSection === link.target
                      ? 'text-brand-gold'
                      : 'text-stone-600 dark:text-stone-300 hover:text-brand-gold'
                    : activeSection === link.target
                    ? 'text-brand-gold'
                    : 'text-stone-100 hover:text-brand-gold'
                }`}
              >
                {link.label}
                {activeSection === link.target && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Utilities */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Dark Mode toggle */}
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-full transition cursor-pointer ${
                scrolled
                  ? 'bg-stone-200 hover:bg-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
                  : 'bg-white/10 hover:bg-white/20 text-stone-100'
              }`}
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* My Reservations Tab Trigger */}
            <button
              onClick={onOpenHistory}
              className={`p-2.5 rounded-full transition cursor-pointer relative ${
                scrolled
                  ? 'bg-stone-200 hover:bg-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
                  : 'bg-white/10 hover:bg-white/20 text-stone-100'
              }`}
              title="My Reservations"
            >
              <Briefcase className="h-4.5 w-4.5" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-black font-mono font-bold text-[9px] h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>

            {/* Sticky Book Now Button */}
            <button
              onClick={onOpenBooking}
              className={`px-5 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] transition duration-300 hover:scale-105 cursor-pointer shadow-md ${
                scrolled
                  ? 'bg-brand-gold text-black hover:bg-black hover:text-brand-gold border border-brand-gold'
                  : 'bg-brand-gold text-black hover:bg-white'
              }`}
            >
              Book Stay
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onToggleDarkMode}
              className={`p-1.5 rounded-full transition cursor-pointer ${
                scrolled
                  ? 'bg-stone-200 text-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  : 'bg-white/10 text-white'
              }`}
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            <button
              onClick={onOpenHistory}
              className={`p-1.5 rounded-full transition cursor-pointer relative ${
                scrolled
                  ? 'bg-stone-200 text-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  : 'bg-white/10 text-white'
              }`}
            >
              <Briefcase className="h-4.5 w-4.5" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-black font-mono text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center">
                  {bookingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                scrolled ? 'text-stone-900 dark:text-white' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-0 z-30 pt-24 pb-8 px-6 bg-stone-100 dark:bg-brand-dark shadow-2xl border-b border-stone-200 dark:border-white/5 flex flex-col space-y-4 lg:hidden"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => handleScrollTo(link.target)}
                  className={`py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-left transition ${
                    activeSection === link.target
                      ? 'text-brand-gold pl-2 border-l-2 border-brand-gold'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-white/5 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-brand-gold text-black py-3 rounded-none font-bold uppercase tracking-[0.2em] text-[10px] shadow-md transition text-center"
              >
                Book Stay Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
