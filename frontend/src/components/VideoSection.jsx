import React from 'react';

const VideoSection = () => {
  return (
    <section className="w-full bg-black overflow-hidden">
      <div className="relative w-full aspect-video md:aspect-[21/9]">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster="/image/ng-image.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/image/banner-video.mp4" type="video/mp4" />
          <img src="/image/ng-image.jpg" alt="Banner Fallback" />
          Your browser does not support the video tag.
        </video>
        
        {/* Overlay for aesthetic */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>
    </section>
  );
};

export default VideoSection;
