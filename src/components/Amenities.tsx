import { Waves, Utensils, Wifi, Car, Wind, Mountain, ConciergeBell, Music, Flame, Flower2, Sofa, PhoneCall } from 'lucide-react';

export default function Amenities() {
  const amenitiesList = [
    {
      icon: <Waves className="h-6 w-6 text-brand-gold" />,
      title: 'Swimming Pool',
      desc: 'Elegant adult infinity pool plus secure splash area for children.'
    },
    {
      icon: <Utensils className="h-6 w-6 text-brand-gold" />,
      title: 'Grand Restaurant',
      desc: 'Authentic gourmet Pakistani flavors paired with curated Continental cuisines.'
    },
    {
      icon: <Wifi className="h-6 w-6 text-brand-gold" />,
      title: 'High-speed Wi-Fi',
      desc: 'Complimentary high-speed fiber coverage across the entire resort campus.'
    },
    {
      icon: <Car className="h-6 w-6 text-brand-gold" />,
      title: 'Secure Valet Parking',
      desc: 'Fully gated, surveillance-watched complimentary guest parking.'
    },
    {
      icon: <Wind className="h-6 w-6 text-brand-gold" />,
      title: 'Air Conditioning',
      desc: 'Sleek localized climate control modules in all guest bedrooms.'
    },
    {
      icon: <Mountain className="h-6 w-6 text-brand-gold" />,
      title: 'Mountain View',
      desc: 'Panoramic sunrises overlooking Bani Gala and Margalla forests.'
    },
    {
      icon: <ConciergeBell className="h-6 w-6 text-brand-gold" />,
      title: 'Room Service',
      desc: 'In-room butler and fine dining service available on speed dial.'
    },
    {
      icon: <Music className="h-6 w-6 text-brand-gold" />,
      title: 'Indoor Event Hall',
      desc: 'State-of-the-art acoustics and banqueting hall for corporate meets.'
    },
    {
      icon: <Flame className="h-6 w-6 text-brand-gold" />,
      title: 'BBQ Pit Area',
      desc: 'Special custom live chargrilling pits with dedicated chefs.'
    },
    {
      icon: <Flower2 className="h-6 w-6 text-brand-gold" />,
      title: 'Family Garden',
      desc: 'Expansive lush green lawns tailored with safe child play elements.'
    },
    {
      icon: <Sofa className="h-6 w-6 text-brand-gold" />,
      title: 'Outdoor Sitting Decks',
      desc: 'Scenic twilight setups around cosy stone fire pits.'
    },
    {
      icon: <PhoneCall className="h-6 w-6 text-brand-gold" />,
      title: '24/7 Reception',
      desc: 'Always active reception team waiting to assist with checkouts or requests.'
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-stone-100 dark:bg-brand-dark text-stone-900 dark:text-brand-text relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold">
            Unrivaled Hospitality
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            5-Star Resort Amenities
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Experience absolute comfort. We provide curated bespoke features to ensure your weekend getaway or family vacation is seamless and delightful.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenitiesList.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-brand-card p-6 rounded-none border border-stone-200/50 dark:border-white/5 hover:border-brand-gold dark:hover:border-brand-gold/60 transition-all duration-300 flex flex-col items-center text-center shadow-sm group hover:-translate-y-1"
            >
              <div className="p-3 bg-stone-100 dark:bg-brand-dark rounded-none border border-stone-200/50 dark:border-white/5 mb-4 group-hover:bg-brand-green/30 transition duration-300">
                {item.icon}
              </div>
              <h3 className="font-serif text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
                {item.title}
              </h3>
              <p className="text-[10px] sm:text-xs text-stone-400 dark:text-stone-400 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
