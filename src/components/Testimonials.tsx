import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import { testimonialsData } from '../data/resortData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Autoplay interval
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-stone-50 dark:bg-brand-dark text-stone-900 dark:text-brand-text relative overflow-hidden">
      <div className="absolute top-0 right-0 h-[350px] w-[350px] bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Quote watermark */}
        <Quote className="h-28 w-28 absolute -top-8 left-4 text-stone-200 dark:text-stone-800/20 opacity-20 -z-10" />

        <div className="space-y-3 mb-12">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold">
            Guest Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Loved By Discerning Travelers
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
        </div>

        {/* Carousel slide */}
        <div className="relative min-h-[250px] md:min-h-[200px] flex items-center justify-center py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 max-w-3xl"
            >
              {/* Star ratings */}
              <div className="flex justify-center space-x-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Comment text */}
              <blockquote className="font-serif text-base sm:text-lg md:text-xl italic text-stone-850 dark:text-stone-250 leading-relaxed font-light max-w-2xl mx-auto">
                &ldquo;{current.comment}&rdquo;
              </blockquote>

              {/* Reviewer identity layout */}
              <div className="flex items-center justify-center space-x-4 pt-2">
                <img
                  src={current.image}
                  alt={current.name}
                  className="h-12 w-12 rounded-none object-cover border border-brand-gold/30 shadow p-0.5 bg-brand-card"
                />
                <div className="text-left text-xs">
                  <cite className="font-bold text-stone-900 dark:text-stone-100 not-italic block">{current.name}</cite>
                  <span className="text-stone-400">{current.role} • {current.location}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center space-x-4 mt-6">
          <button
            onClick={handlePrev}
            className="rounded-none bg-stone-200/50 p-2 text-stone-700 hover:bg-stone-250 dark:bg-brand-card dark:text-stone-300 dark:hover:bg-brand-green/35 border border-stone-300/30 dark:border-white/5 transition cursor-pointer"
            title="Previous Testimonial"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex space-x-1.5">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1 transition-all duration-350 cursor-pointer ${
                  currentIndex === index ? 'w-6 bg-brand-gold' : 'w-2 bg-stone-300 dark:bg-stone-700'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="rounded-none bg-stone-200/50 p-2 text-stone-700 hover:bg-stone-250 dark:bg-brand-card dark:text-stone-300 dark:hover:bg-brand-green/35 border border-stone-300/30 dark:border-white/5 transition cursor-pointer"
            title="Next Testimonial"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
