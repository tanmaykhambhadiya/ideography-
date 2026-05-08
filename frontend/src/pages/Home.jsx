import React from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import AboutSection from '../components/AboutSection';
import VideoSection from '../components/VideoSection';
import ServiceSection from '../components/ServiceSection';
import PortfolioGrid from '../components/PortfolioGrid';
import ClientLogos from '../components/ClientLogos';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <VideoSection />
      <ServiceSection />
      <PortfolioGrid />
      <ClientLogos />
      <Testimonials />
    </>
  );
};

export default Home;
