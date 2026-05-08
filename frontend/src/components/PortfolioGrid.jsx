import React from 'react';
import { motion } from 'framer-motion';

const portfolioItems = [
  { src: '/image/Ayu-resize_.jpg', tall: true },
  { src: '/image/Cavins-Butter.jpg', tall: false },
  { src: '/image/Cavin-Kart-This-Summer-Creative.jpg', tall: false },
  { src: '/image/Launch-Ads.png', tall: true },
  { src: '/image/Artboard-2.jpg', tall: true },
  { src: '/image/Racket-Frame-3.jpg', tall: false },
  { src: '/image/Frame.png', tall: false },
  { src: '/image/racket.jpg', tall: true },
];

const PortfolioGrid = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold leading-tight text-black"
          >
            LIVE IN A <span className="italic text-theme font-serif">World</span> <br />
            OF CREATIVE DESIGNS
          </motion.h2>
          <motion.a 
            href="/portfolio"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-black/60 border-b border-black/20 pb-1 hover:text-theme hover:border-theme transition-colors uppercase tracking-widest text-sm font-bold"
          >
            Creative portfolio
          </motion.a>
        </div>
      </div>

      {/* Infinite Scrolling Masonry Track */}
      <div className="relative w-full overflow-hidden py-10">
        <div className="flex animate-scroll-portfolio">
          {/* Loop many times for seamless scrolling */}
          {[1, 2, 3].map((loop) => (
            <div key={loop} className="flex gap-6 px-3">
              {/* Column 1 */}
              <div className="flex flex-col gap-6 w-[300px]">
                <PortfolioItem item={portfolioItems[0]} />
                <PortfolioItem item={portfolioItems[1]} />
              </div>
              {/* Column 2 */}
              <div className="flex flex-col gap-6 w-[300px] mt-12">
                <PortfolioItem item={portfolioItems[2]} />
                <PortfolioItem item={portfolioItems[3]} />
              </div>
              {/* Column 3 */}
              <div className="flex flex-col gap-6 w-[300px]">
                <PortfolioItem item={portfolioItems[4]} />
                <PortfolioItem item={portfolioItems[5]} />
              </div>
              {/* Column 4 */}
              <div className="flex flex-col gap-6 w-[300px] mt-12">
                <PortfolioItem item={portfolioItems[6]} />
                <PortfolioItem item={portfolioItems[7]} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-portfolio {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-scroll-portfolio {
          animation: scroll-portfolio 40s linear infinite;
        }
        .animate-scroll-portfolio:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

const PortfolioItem = ({ item }) => (
  <motion.div
    whileHover={{ scale: 0.98 }}
    className={`relative overflow-hidden rounded-[40px] bg-gray-100 ${item.tall ? 'h-[500px]' : 'h-[350px]'} w-full group shadow-lg`}
  >
    <img 
      src={item.src} 
      alt="Portfolio" 
      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
  </motion.div>
);

export default PortfolioGrid;
