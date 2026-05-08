import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 50) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { 
      name: 'Portfolio', 
      path: '/portfolio',
      dropdown: [
        { name: 'Branding', path: '/portfolio/branding' },
        { name: 'e-Commerce', path: '/portfolio/ecommerce' },
        { name: 'Performance', path: '/portfolio/performance' },
        { name: 'Social Media', path: '/portfolio/social' },
      ]
    },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="fixed top-0 left-0 w-full z-[1000] px-6 py-6 lg:px-12"
      >
        <div className="flex justify-between items-center max-w-[1500px] mx-auto gap-4">
          {/* Logo Capsule */}
          <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-full px-8 py-5 flex items-center shadow-2xl">
            <Link to="/">
              <img src="/image/clients/logo.png" alt="Ideography Logo" className="h-9 md:h-11 object-contain" />
            </Link>
          </div>

          {/* Navigation Capsule */}
          <nav className="hidden lg:flex bg-black/90 backdrop-blur-xl border border-white/10 rounded-full px-12 py-5 items-center shadow-2xl">
            <ul className="flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <Link 
                    to={link.path}
                    className="text-white hover:text-[#ffaf00] text-[15px] font-medium transition-all duration-300 flex items-center gap-1.5"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} className="opacity-50 group-hover:rotate-180 transition-transform" />}
                  </Link>
                  {link.dropdown && (
                    <div className="absolute top-full left-0 mt-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 min-w-[200px] z-50">
                      <div className="bg-black border border-white/10 rounded-[24px] p-3 shadow-2xl backdrop-blur-3xl overflow-hidden">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="block px-5 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-xl text-sm transition-all"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link 
              to="/contact"
              className="bg-white text-[#ffaf00] px-10 py-5 rounded-full font-[800] text-[15px] hover:bg-[#ffaf00] hover:text-white transition-all duration-300 shadow-2xl whitespace-nowrap uppercase tracking-wide"
            >
              Let's Talk
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden bg-black/90 backdrop-blur-xl border border-white/10 p-5 rounded-full text-white shadow-2xl"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[2000] bg-black p-10 flex flex-col"
          >
            <div className="flex justify-between items-center mb-20">
              <img src="/image/clients/logo.png" alt="Logo" className="h-10" />
              <button onClick={() => setMobileMenuOpen(false)} className="text-white bg-white/5 p-4 rounded-full">
                <X size={32} />
              </button>
            </div>
            <nav className="flex flex-col gap-10">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-5xl font-black text-white hover:text-[#ffaf00] transition-colors uppercase tracking-tight"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
