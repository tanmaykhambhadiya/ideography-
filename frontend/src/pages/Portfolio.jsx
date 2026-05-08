import React from 'react';
import { motion } from 'framer-motion';

const portfolioItems = [
  // Column 1
  { src: '/image/Ayu-resize_.jpg', tall: true },
  { src: '/image/Cavins-Butter.jpg', tall: false },
  // Column 2
  { src: '/image/Cavin-Kart-This-Summer-Creative.jpg', tall: false },
  { src: '/image/Launch-Ads.png', tall: true },
  // Column 3
  { src: '/image/Artboard-2.jpg', tall: true },
  { src: '/image/Racket-Frame-3.jpg', tall: false },
  // Column 4
  { src: '/image/Frame.png', tall: false },
  { src: '/image/racket.jpg', tall: true },
];

const Portfolio = () => {
  return (
    <>
      {/* Banner */}
      <section 
        className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/image/Behance-Banner.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-5xl md:text-7xl font-bold text-white"
        >
          Portfolio
        </motion.h1>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold text-dark leading-tight"
            >
              LIVE IN A <span className="italic text-theme font-serif">World</span> <br />
              OF CREATIVE DESIGNS
            </motion.h2>
            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-theme border-b border-theme pb-1 hover:text-dark hover:border-dark transition-colors uppercase tracking-widest text-sm"
            >
              Creative portfolio
            </motion.a>
          </div>
        </div>

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              <PortfolioCard item={portfolioItems[0]} />
              <PortfolioCard item={portfolioItems[1]} />
            </div>
            {/* Column 2 */}
            <div className="flex flex-col gap-6 md:mt-10">
              <PortfolioCard item={portfolioItems[2]} />
              <PortfolioCard item={portfolioItems[3]} />
            </div>
            {/* Column 3 */}
            <div className="flex flex-col gap-6">
              <PortfolioCard item={portfolioItems[4]} />
              <PortfolioCard item={portfolioItems[5]} />
            </div>
            {/* Column 4 */}
            <div className="flex flex-col gap-6 md:mt-10">
              <PortfolioCard item={portfolioItems[6]} />
              <PortfolioCard item={portfolioItems[7]} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const PortfolioCard = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.03 }}
    className={`relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer ${item.tall ? 'aspect-[2/3]' : 'aspect-[4/3]'}`}
  >
    <img 
      src={item.src} 
      alt="Portfolio" 
      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80" 
    />
    <a 
      href="#" 
      className="absolute bottom-4 right-4 bg-theme text-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
    >
      Visit Now
    </a>
  </motion.div>
);

export default Portfolio;
