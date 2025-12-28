import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, MapPin, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { locationsData, navigationLinks } from '../data/mock';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <footer id="locations" className="bg-black border-t border-gray-800">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <a href="/" className="flex items-center gap-3 mb-6">
              <Scissors className="w-7 h-7 text-white" />
              <span className="text-white text-xl font-bold tracking-[0.2em] uppercase">
                STUDIO
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Where artistry meets precision. Defining style since 2010.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Salons Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-6">
              SALONS
            </h3>
            <ul className="space-y-4">
              {locationsData.map((location) => (
                <li key={location.city}>
                  <a href="#" className="group flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gray-600 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white text-sm font-medium group-hover:text-gray-400 transition-colors">
                        {location.city}
                      </span>
                      <p className="text-gray-600 text-xs mt-1">
                        {location.address}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Academy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-6">
              ACADEMY
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Workshops
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Masterclasses
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Career Opportunities
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-6">
              NEWSLETTER
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Subscribe for exclusive offers and style tips.
            </p>
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-transparent border-b border-gray-700 py-3 pr-12 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-gray-400 transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            {isSubmitted && (
              <p className="text-gray-400 text-xs mt-3 tracking-wide">
                Thank you for subscribing!
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs tracking-wide">
              © 2025 STUDIO. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-600 text-xs hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 text-xs hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
