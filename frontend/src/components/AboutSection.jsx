import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Column */}
          <div className="lg:w-1/3 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-black text-2xl font-medium leading-tight"
            >
              What <br /> Define Us
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden md:block"
            >
              <img 
                src="/image/_Group_ yellow.png" 
                alt="About Visual" 
                className="w-full max-w-[300px] h-auto object-contain" 
              />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:w-2/3">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold text-black leading-tight mb-8"
            >
              We Think With Purpose, Create With Passion & Lead Brands To Success.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-black/70 leading-relaxed mb-10 text-justify"
            >
              At The Ideography, our mission is to make new product launches legendary. We work
              with specialists and technology leaders to create a tangible impact for your
              business, pushing creative boundaries to put your brand on the global stage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a 
                href="/about" 
                className="inline-block bg-black text-white hover:bg-theme px-10 py-4 rounded-full font-bold transition-all"
              >
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
