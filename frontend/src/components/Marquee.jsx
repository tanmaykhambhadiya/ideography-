import React from 'react';

const Marquee = () => {
  const words = ["WE CREATE PRODUCT STORY", "WE CREATE PRODUCT STORY", "WE CREATE PRODUCT STORY", "WE CREATE PRODUCT STORY"];
  
  return (
    <div className="bg-white py-12 md:py-16 overflow-hidden relative z-20">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Loop many times for seamless scrolling */}
        {[...words, ...words, ...words, ...words].map((word, index) => (
          <div key={index} className="flex items-center gap-16 px-8">
            <img src="/image/Group-5.png" alt="Icon" className="h-6 md:h-7 w-auto" />
            <span className="text-black text-4xl md:text-6xl font-[900] uppercase tracking-[-0.03em]">
              {word}
            </span>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
