import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center bg-[#0a0a0a] overflow-hidden pt-20">
      {/* Background Grid Image */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'url(/image/Header-Section-BG.jpg)',
          backgroundSize: '800px 800px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat'
        }}
      />

      <div className="container mx-auto px-6 lg:px-16 relative z-10 h-full flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full h-full">
          {/* Text Content - Center-Left */}
          <div className="lg:w-8/12 flex flex-col justify-center h-full pt-10">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-7xl lg:text-[85px] font-[900] leading-[1.0] tracking-tight uppercase mb-10 text-white"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              Design. Strategy. Sales. <br />
              All aligned with experts
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70 max-w-2xl mb-20 font-medium"
            >
              Since 2021, iDEOGRAPHY has been turning ideas into powerful visuals and strategies.
            </motion.p>

            {/* Spinning Badge - Bottom Left */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-32 h-32 md:w-36 md:h-36"
            >
              <motion.img 
                src="/image/7day.png" 
                alt="Launch in 7 Days"
                className="w-full h-full object-contain"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="/image/icons.png" alt="Icon" className="w-10 h-10 object-contain" />
              </div>
            </motion.div>
          </div>

          {/* Portrait Content - Absolute Bottom Right */}
          <div className="lg:w-4/12 relative h-full flex items-end justify-end pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full h-[90%] flex items-end justify-end"
            >
              {/* Yellow Circle Backdrop */}
              <div className="absolute top-[40%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-[#ffaf00] rounded-full z-0" />
              
              {/* Portrait Image - Pinned to bottom */}
              <img 
                src="/image/sliders.png" 
                alt="Founder" 
                className="relative z-10 h-full w-auto object-contain object-bottom filter grayscale"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
