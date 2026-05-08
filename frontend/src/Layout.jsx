import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PromoPopup from './components/PromoPopup';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-theme selection:text-white">
      <Header />
      <main>{children}</main>
      <Footer />
      <PromoPopup />
    </div>
  );
};

export default Layout;
