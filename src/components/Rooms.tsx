import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bed, Users, Square, ChevronRight, Star, Heart } from 'lucide-react';
import { Room } from '../types';
import { roomsData } from '../data/resortData';

interface RoomsProps {
  onBookRoom: (room: Room) => void;
}

export default function Rooms({ onBookRoom }: RoomsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);

  const categories = [
    { label: 'All Accommodations', id: 'all' },
    { label: 'Deluxe Room', id: 'deluxe' },
    { label: 'Executive Suite', id: 'executive' },
    { label: 'Family Suite', id: 'family' },
    { label: 'Mountain View', id: 'mountain' },
  ];

  const filteredRooms = selectedCategory === 'all'
    ? roomsData
    : roomsData.filter(room => room.category === selectedCategory);

  return (
    <section id="rooms" className="py-24 bg-stone-50 dark:bg-brand-dark text-stone-900 dark:text-brand-text">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold">
            Exquisite Sanctuary
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Our Luxury Living Suites
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Choose from our premium selected rooms and suites. Every stay is custom detailed with organic linens, breathtaking mountain scenery, and round-the-clock butler desk access.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-[0.15em] transition duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-brand-gold text-black shadow-md border border-brand-gold'
                  : 'bg-stone-200 hover:bg-stone-300 text-stone-600 dark:bg-brand-card dark:hover:bg-brand-green/30 dark:text-stone-300 border border-stone-300/30 dark:border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                layout
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onMouseEnter={() => setHoveredRoomId(room.id)}
                onMouseLeave={() => setHoveredRoomId(null)}
                className="bg-white dark:bg-brand-card border border-stone-200/50 dark:border-white/5 rounded-none overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
              >
                {/* Image Block */}
                <div className="relative overflow-hidden aspect-[16/10] z-0">
                  <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Decorative rating tag */}
                  <div className="absolute top-4 left-4 bg-stone-900/85 backdrop-blur-sm text-stone-100 text-[10px] font-bold px-3 py-1 rounded-none flex items-center space-x-1 border border-white/5">
                    <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                    <span>{room.rating.toFixed(1)}</span>
                  </div>

                  {/* Price overlay */}
                  <div className="absolute bottom-4 right-4 bg-brand-gold text-black px-4 py-2 rounded-none border border-white/10 shadow-lg">
                    <span className="text-[9px] text-black/60 block -mb-0.5 uppercase tracking-wider font-mono">From</span>
                    <span className="font-serif font-bold text-sm sm:text-base">Rs. {room.price.toLocaleString()}</span>
                    <span className="text-[9px] text-black/60 font-light"> / night</span>
                  </div>
                </div>

                {/* Body Block */}
                <div className="p-6 sm:p-8 space-y-4 text-left flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-brand-gold transition">
                      {room.name}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed font-light">
                      {room.longDescription}
                    </p>
                  </div>

                  {/* Room Specs */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 dark:border-white/5 text-[11px] text-stone-500 dark:text-stone-400 font-medium">
                    <div className="flex items-center space-x-1.5">
                      <Bed className="h-3.5 w-3.5 text-brand-gold" />
                      <span>{room.bedType}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Users className="h-3.5 w-3.5 text-brand-gold" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Square className="h-3.5 w-3.5 text-brand-gold" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  {/* Amenities Snippet */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {room.amenities.slice(0, 4).map((am, index) => (
                      <span
                        key={index}
                        className="text-[9px] font-semibold tracking-[0.1em] uppercase px-2.5 py-1 rounded-none bg-stone-100 dark:bg-brand-dark text-stone-500 dark:text-stone-400 border border-stone-200/50 dark:border-white/5"
                      >
                        {am}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 mt-auto">
                    <button
                      onClick={() => onBookRoom(room)}
                      className="w-full bg-brand-gold text-black rounded-none py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer hover:bg-white"
                    >
                      <span>Book Stay Now</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
