import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../data/mock';

const ServicesMenu = () => {
  const [activeCategory, setActiveCategory] = useState(servicesData.categories[0].name);

  const activeServices = servicesData.categories.find(
    (cat) => cat.name === activeCategory
  )?.services || [];

  return (
    <section id="services" className="bg-black py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-gray-500 text-sm tracking-[0.3em] uppercase mb-4">THE MENU</p>
          <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight">
            SERVICES
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12 border-b border-gray-800 pb-6"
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

        {/* Services List */}
        <div className="space-y-0">
          {activeServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-center justify-between py-6 border-b border-gray-800 group-hover:border-gray-600 transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 text-xs font-medium">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-white text-lg md:text-xl font-medium tracking-wide group-hover:text-gray-300 transition-colors duration-300">
                    {service.name}
                  </h3>
                </div>
                <div className="flex items-center gap-8">
                  <span className="text-white text-lg md:text-xl font-bold tracking-wide">
                    {service.price}
                  </span>
                  <span className="w-0 group-hover:w-12 h-[1px] bg-white transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Book CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8"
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
