import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { GalleryItem } from '../types';
import { galleryItems } from '../data/resortData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = [
    { label: 'All Gallery', id: 'all' },
    { label: 'Rooms & Suites', id: 'rooms' },
    { label: 'Swimming Pools', id: 'pool' },
    { label: 'Fine Dining', id: 'restaurant' },
    { label: 'Mountain Nature', id: 'nature' },
    { label: 'Weddings & Celebrations', id: 'weddings' },
    { label: 'Outdoor Vistas', id: 'outdoor' }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const handleOpenLightbox = (item: GalleryItem) => {
    // Find the index of this item in the filtered list
    const index = filteredItems.findIndex(x => x.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-stone-100 dark:bg-brand-dark text-stone-900 dark:text-brand-text relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold flex items-center justify-center space-x-1.5">
            <Image className="h-4 w-4 text-brand-gold" />
            <span>Visual Tour</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Capturing the Mountain Magic
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Take a stroll through our digital photo album. See the majestic sun rays, custom room structures, pristine poolside, and custom setups created by our crew.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveFilter(tab.id);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-[0.15em] transition cursor-pointer duration-300 ${
                activeFilter === tab.id
                  ? 'bg-brand-gold text-black border border-brand-gold shadow-md'
                  : 'bg-stone-200 hover:bg-stone-300 text-stone-600 dark:bg-brand-card dark:hover:bg-brand-green/30 dark:text-stone-400 border border-stone-300/30 dark:border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Display */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => handleOpenLightbox(item)}
                className="break-inside-avoid relative overflow-hidden rounded-none bg-white dark:bg-brand-card border border-stone-200/50 dark:border-white/5 shadow-sm cursor-zoom-in group z-0"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto object-cover transition duration-500 group-hover:scale-103"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <div className="bg-brand-gold/90 backdrop-blur-md border border-white/20 rounded-none p-3.5 text-black shadow">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Fullscreen Lightbox Slideshow */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-10 rounded-none bg-stone-900/80 border border-white/5 p-2.5 text-stone-300 hover:bg-brand-green hover:text-white transition cursor-pointer"
              title="Close Lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Back Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 z-10 rounded-none bg-stone-900/80 border border-white/5 p-2.5 text-stone-300 hover:bg-brand-green hover:text-white transition cursor-pointer"
              title="Previous Photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Forward Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 z-10 rounded-none bg-stone-900/80 border border-white/5 p-2.5 text-stone-300 hover:bg-brand-green hover:text-white transition cursor-pointer"
              title="Next Photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Slide Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-none border border-white/5 shadow-2xl"
            >
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-none mx-auto"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm text-brand-gold text-xs py-2 px-5 rounded-none border border-white/10 text-center font-medium max-w-md truncate">
                {filteredItems[lightboxIndex].alt}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
