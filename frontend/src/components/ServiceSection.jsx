import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    number: '(01)',
    title: 'Branding',
    list: ['Packaging Design', 'Ai Product generation', 'Branding strategies', 'Product mocking'],
    image: '/image/website Assets/Service 1.jpg'
  },
  {
    number: '(02)',
    title: 'e-Commerce',
    list: ['Store Set-Up', 'D2C PDP Design', 'Amazon A+ content design', 'Myntra IGX & Flipkart creatives', 'e-Comm Account management'],
    image: '/image/website Assets/service 2.jpg'
  },
  {
    number: '(03)',
    title: 'Performance',
    list: ['Infographics & video content', 'Sponsored Product placement', 'Ads Banners & creatives', 'Ai Integration visuals'],
    image: '/image/website Assets/service 3.jpg'
  },
  {
    number: '(04)',
    title: 'Social media',
    list: ['Strategy & calendar', 'Profile management', 'Reels & gifs', 'Generative AI visuals'],
    image: '/image/website Assets/service 4.jpg'
  }
];

const ServiceSection = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Complex <br /> proficiency
          </motion.h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col md:flex-row items-center py-12 border-b border-white/10 hover:bg-white/[0.02] transition-all px-6"
            >
              <div className="md:w-1/12 text-theme font-bold text-xl mb-4 md:mb-0">
                {service.number}
              </div>
              
              <div className="md:w-3/12 mb-6 md:mb-0">
                <h3 className="text-3xl md:text-4xl font-bold group-hover:text-theme transition-colors">
                  {service.title}
                </h3>
              </div>

              <div className="md:w-4/12 mb-8 md:mb-0">
                <ul className="grid grid-cols-1 gap-2">
                  {service.list.map((item, i) => (
                    <li key={i} className="text-white/60 hover:text-white transition-colors cursor-default">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:w-4/12 flex justify-end overflow-hidden rounded-2xl">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-48 md:h-64 object-cover transform scale-110 group-hover:scale-100 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
