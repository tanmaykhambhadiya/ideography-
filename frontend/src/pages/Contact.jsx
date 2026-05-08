import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: <img src="/image/map.png" alt="Location" className="w-10 h-10 p-2 bg-white rounded-full" />,
    title: 'Address',
    content: '1002 West 5th Ave, Alaska, New York, 55060',
    href: null,
  },
  {
    icon: <img src="/image/phone-call.png" alt="Phone" className="w-10 h-10 p-2 bg-white rounded-full" />,
    title: 'Phone',
    content: '+91 95557 61953',
    href: 'tel:+919555761953',
  },
  {
    icon: <img src="/image/email.png" alt="Email" className="w-10 h-10 p-2 bg-white rounded-full" />,
    title: 'Email',
    content: 'contactemail@gmail.com',
    href: 'mailto:contactemail@gmail.com',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: '', email: '', phone: '', company: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Submit to API
    console.log(formData);
  };

  return (
    <>
      {/* Hero heading */}
      <section className="pt-40 pb-10">
        <div className="container mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        className="relative py-20"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.87), rgba(14,10,10,0.3)), url('/image/bg-contact.jpg')",
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: Info */}
            <div className="lg:col-span-5">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                Let's Connect
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/70 text-lg mb-12 leading-relaxed"
              >
                We're excited to hear your ideas! Whether you're looking for a new website, branding strategy, or digital marketing support — our team is ready to bring your vision to life.
              </motion.p>

              <div className="space-y-8">
                {contactInfo.map((info, i) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    {info.icon}
                    <div>
                      <p className="text-theme font-semibold mb-1">{info.title}</p>
                      {info.href ? (
                        <a href={info.href} className="text-white hover:text-theme transition-colors">{info.content}</a>
                      ) : (
                        <p className="text-white">{info.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl"
              >
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm text-white mb-2">Full Name*</label>
                      <input
                        type="text" name="fullname" required
                        value={formData.fullname} onChange={handleChange}
                        className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white mb-2">Email Address*</label>
                      <input
                        type="email" name="email" required
                        value={formData.email} onChange={handleChange}
                        className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm text-white mb-2">Phone Number</label>
                      <input
                        type="text" name="phone"
                        value={formData.phone} onChange={handleChange}
                        className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white mb-2">Company / Institution</label>
                      <input
                        type="text" name="company"
                        value={formData.company} onChange={handleChange}
                        className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm text-white mb-2">Subject / Topic*</label>
                    <input
                      type="text" name="subject" required
                      value={formData.subject} onChange={handleChange}
                      className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all"
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm text-white mb-2">Message / Question*</label>
                    <textarea
                      name="message" rows="4" required
                      value={formData.message} onChange={handleChange}
                      className="w-full bg-transparent border border-white/25 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-theme focus:ring-1 focus:ring-theme/50 outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="flex justify-center">
                    <button 
                      type="submit"
                      className="bg-theme hover:bg-black text-white font-semibold uppercase tracking-wider px-12 py-4 rounded-full transition-all duration-300 flex items-center gap-3"
                    >
                      Submit Inquiry
                      <Send size={18} />
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
