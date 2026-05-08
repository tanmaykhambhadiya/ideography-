import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    text: "I loved this company! And give the project 5 out of 5 stars and strongly recommend. Because the finished project not only beautiful but also exactly what we hoped.",
    author: "Olivia Dunham",
    role: "Model at VS",
    stars: 5,
  },
  {
    text: "I loved this company! Because not only the finished project is beautiful, it's also exactly what we hoped. Highly recommend.",
    author: "Olivia Dunham",
    role: "Model at VS",
    stars: 5,
  },
  {
    text: "I loved this company! Because not only the finished project is beautiful, it's also exactly what we hoped. Highly recommend.",
    author: "Olivia Dunham",
    role: "Model at VS",
    stars: 5,
  },
];

const stats = [
  { value: '80', suffix: '%', label: 'Returning Clients', bg: 'bg-black' },
  { value: '4.5', suffix: '★', label: 'Average Rating', bg: 'bg-white', textColor: 'text-black' },
  { value: '100', suffix: '+', label: 'Happy Clients', bg: 'bg-theme' },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section 
      className="py-24 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/image/testimonials.png')" }}
    >
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <p className="text-theme uppercase tracking-[0.3em] text-sm mb-4">Testimonials</p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
          {/* Stats Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`${stat.bg} ${stat.textColor || 'text-white'} rounded-3xl p-8 flex flex-col items-center justify-center flex-1`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-black">{stat.value}</span>
                  <span className="text-3xl font-bold">{stat.suffix}</span>
                </div>
                <p className={`mt-2 text-lg ${stat.textColor ? 'text-black/60' : 'text-white/60'}`}>{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Carousel */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 md:p-14 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                      <Star key={i} size={20} className="fill-theme text-theme" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl leading-relaxed text-white/80 italic mb-10">
                    "{testimonials[current].text}"
                  </p>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <h5 className="text-xl font-bold">{testimonials[current].author}</h5>
                    <p className="text-white/40">{testimonials[current].role}</p>
                  </div>
                  <img src="/image/Group-16.png" alt="quote" className="w-10 h-10 opacity-40" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex gap-4 mt-8">
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-theme transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-theme transition-all"
              >
                <ChevronRight size={24} />
              </button>
              <div className="flex items-center gap-2 ml-auto">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-theme w-8' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
