import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../data/mock';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-[#0a0a0a] overflow-hidden"
    >
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative w-full md:w-2/5 h-64 md:h-80 overflow-hidden">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-500" />
          
          {/* Price Tag */}
          <div className="absolute top-4 left-4 bg-white text-black px-4 py-2">
            <span className="text-sm font-bold tracking-wide">{service.price}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-white text-xl md:text-2xl font-bold tracking-wide uppercase mb-4 group-hover:text-gray-300 transition-colors duration-300">
              {service.name}
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Book Button */}
          <div className="mt-6 md:mt-8">
            <a
              href="#book"
              className="inline-flex items-center gap-3 text-white text-sm font-medium tracking-[0.1em] uppercase group/btn"
            >
              <span className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-white group-hover/btn:after:w-full after:transition-all after:duration-300">
                BOOK NOW
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Border Animation */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
};

const ServicesMenu = () => {
  const [activeCategory, setActiveCategory] = useState(servicesData.categories[0].name);

  const activeServices = servicesData.categories.find(
    (cat) => cat.name === activeCategory
  )?.services || [];

  return (
    <section id="services" className="bg-black py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-gray-500 text-sm tracking-[0.3em] uppercase mb-4">THE MENU</p>
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight">
              SERVICES
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-md">
            Expert treatments tailored to elevate your unique style and beauty.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {servicesData.categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
                activeCategory === category.name
                  ? 'bg-white text-black'
                  : 'bg-transparent text-gray-400 border border-gray-700 hover:border-white hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {activeServices.map((service, index) => (
              <ServiceCard key={service.name} service={service} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="#book"
            className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-gray-100 transition-all duration-300"
          >
            BOOK YOUR SERVICE
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesMenu;
