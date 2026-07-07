import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, ArrowUpRight } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  const phoneNumber = '923005314401';
  const customMessage = 'Hello, I am interested in booking a luxury stay at Mountain View Resort on Imran Khan Road, Bani Gala. Could you please share the availability?';
  const encodedMessage = encodeURIComponent(customMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-[#0a0c0b] text-brand-text text-[11px] font-medium py-2 px-3 rounded-none shadow-lg border border-brand-gold/15 flex items-center space-x-2 max-w-[200px]"
          >
            <span>💬 Chat Live with Resort Front Desk!</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-stone-400 hover:text-brand-gold rounded-none transition cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.a
        id="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl hover:bg-emerald-500 transition relative group"
        title="Chat on WhatsApp"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-20 animate-ping" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path d="M12.012 2c-5.506 0-9.985 4.479-9.985 9.985 0 2.13.665 4.103 1.8 5.733L2.012 22l4.435-1.733c1.61.97 3.493 1.53 5.565 1.53 5.506 0 9.985-4.479 9.985-9.985S17.518 2 12.012 2zm4.73 13.158c-.244.683-1.22 1.252-1.677 1.317-.457.065-.89.284-2.887-.504-2.55-1.008-4.133-3.62-4.26-3.792-.127-.172-1.037-1.382-1.037-2.63s.642-1.854.87-2.106c.228-.252.5-.317.667-.317.167 0 .333.004.477.012.15.008.35-.057.548.423.2.488.683 1.667.74 1.78.057.114.094.244.016.39-.077.146-.118.236-.232.37-.114.134-.24.3-.342.4-.114.114-.232.236-.1.464.134.228.598.984 1.285 1.597.887.79 1.635 1.033 1.862 1.147.228.114.362.098.496-.057.134-.154.58-.675.736-.902.154-.228.31-.19.52-.114.21.077 1.334.63 1.562.744.228.114.38.17.435.264.057.094.057.545-.187 1.228z" />
        </svg>
        <span className="absolute -top-1 -right-1 bg-stone-900 text-[9px] text-stone-100 font-bold px-1.5 py-0.5 rounded-full border border-stone-800 scale-0 group-hover:scale-100 transition duration-200">
          HI!
        </span>
      </motion.a>
    </div>
  );
}
