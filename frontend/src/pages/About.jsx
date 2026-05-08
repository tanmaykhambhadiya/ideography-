import React from 'react';
import { motion } from 'framer-motion';

const teamMembers = [
  { name: 'Kuldeep', role: 'Founder Marketing & Creative Head', image: '/image/abt/kuldeep.png' },
  { name: 'Neha', role: 'E-Comm Head', image: '/image/abt/neha.png' },
  { name: 'Nisha', role: 'Creative Head & AI Specialist', image: '/image/abt/nisha.png' },
];

const About = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{ 
            backgroundImage: 'url(/image/Header-Section-BG.jpg)',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat'
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-2/3">
              <motion.img 
                src="/image/Since2021.png" 
                alt="Since 2021" 
                className="max-w-full"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <div className="lg:w-1/3 flex flex-col items-end gap-6">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="w-36 h-36 flex items-center justify-center relative">
                  <motion.img 
                    src="/image/7day.png" 
                    alt="7 Days" 
                    className="absolute inset-0 w-full h-full object-contain"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <img src="/image/icons.png" alt="icon" className="w-10 h-10 relative z-10" />
                </div>
              </motion.div>
              <motion.p 
                className="text-white/60 text-right text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                I founded The Ideography as a small, freelance-based venture.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-white text-dark py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-5/12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-6xl font-bold mb-8">About Us</h2>
                <div className="hidden md:block">
                  <img src="/image/ABT/right.png" alt="Arrow" className="w-44" />
                </div>
              </motion.div>
            </div>
            <div className="lg:w-7/12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg leading-relaxed text-dark/80 text-justify space-y-6"
              >
                <p>
                  For over a decade, I've been transforming ideas into compelling visual stories. My journey began in traditional advertising, where I mastered the art of visual communication before moving into the world of digital branding and brand growth.
                </p>
                <p>
                  Over the years, I've worked with leading brands across FMCG, automotive, and lifestyle industries, including Emami, Castrol, Gulf, Relaxo, and more. Collaborating with modern e-commerce startups on platforms like Amazon, Myntra, and Flipkart gave me deep insight into strategic marketing and brand scaling.
                </p>
                <p>
                  In 2021, I founded The Ideography as a freelance-driven creative venture focused on solving brand communication challenges through strategic design. Today, with the rise of Gen AI and automation, The Ideography is evolving into a complete launchpad for building impactful brands and turning products into market heroes through creativity, strategy, and innovation.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {/* Team Members */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center group"
              >
                <div className="relative overflow-hidden rounded-3xl mb-6 aspect-square bg-white/5">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <p className="text-white/50">{member.role}</p>
              </motion.div>
            ))}
          </div>

          {/* About Team */}
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-6"
              >
                <h3 className="text-4xl font-bold">About Team</h3>
                <div className="hidden md:block">
                  <img src="/image/ABT/rightarrow.png" alt="Arrow" className="w-44" />
                </div>
              </motion.div>
            </div>
            <div className="lg:w-1/2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg leading-relaxed text-white/70 text-justify"
              >
                For over a decade, I've been dedicated to one craft: transforming ideas into compelling visual stories. My name is Kuldeep Singh Chauhan, my journey began in the fast-paced world of traditional advertising, where I mastered the visual of communication. This foundation naturally led me to the dynamic frontier of digital branding, where I have spent years building and scaling brands for success.
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
