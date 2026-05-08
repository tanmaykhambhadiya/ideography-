import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const PromoPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if they've already seen it this session
      const hasSeen = sessionStorage.getItem('promo_seen');
      if (!hasSeen) {
        setIsVisible(true);
      }
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    sessionStorage.setItem('promo_seen', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          
          {/* Popup Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[30px] overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl"
          >
            {/* Close Button */}
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 z-20 text-black/50 hover:text-black hover:rotate-90 transition-all p-2"
            >
              <X size={24} />
            </button>

            {/* Left: Image */}
            <div className="md:w-5/12 bg-gray-100">
              <img 
                src="/image/abt/pop.png" 
                alt="Promo" 
                className="w-full h-full object-cover min-h-[300px]" 
              />
            </div>

            {/* Right: Content */}
            <div className="md:w-7/12 p-10 md:p-14 flex flex-col justify-center text-center">
              <h2 className="text-4xl font-black text-black leading-tight uppercase mb-4">
                Give Your Product Image
              </h2>
              <p className="text-2xl font-medium text-black/80 mb-10">
                Take Your Creatives In 7 Days!
              </p>
              
              <form 
                onSubmit={(e) => { e.preventDefault(); closePopup(); }}
                className="flex flex-col gap-4 mb-10"
              >
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required
                  className="w-full border border-gray-200 rounded-xl px-6 py-4 text-black focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                />
                <button 
                  type="submit"
                  className="bg-theme text-white font-bold py-4 rounded-xl hover:bg-black transition-colors uppercase tracking-wider"
                >
                  Share Details
                </button>
              </form>
              
              <p className="text-2xl text-black">
                Concept to Launch in <span className="font-black text-4xl">7</span> days
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PromoPopup;
