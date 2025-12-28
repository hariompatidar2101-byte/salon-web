import React from 'react';
import { motion } from 'framer-motion';
import { galleryData } from '../data/mock';

const GalleryItem = ({ item, index }) => {
  const isPortrait = item.aspectRatio === 'portrait';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden cursor-pointer ${
        isPortrait ? 'row-span-2' : 'row-span-1'
      }`}
    >
      <div className="relative h-full min-h-[300px]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/70 transition-all duration-500" />
        
        {/* Content on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="text-center">
            <span className="block text-gray-400 text-xs tracking-[0.3em] uppercase mb-2">
              STYLE
            </span>
            <h3 className="text-white text-2xl md:text-3xl font-black tracking-wide uppercase">
              {item.title}
            </h3>
            <div className="w-12 h-[2px] bg-white mx-auto mt-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-black py-24 md:py-32 border-t border-gray-800">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-gray-500 text-sm tracking-[0.3em] uppercase mb-4">
            INSPIRATION
          </p>
          <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight">
            FIND YOUR STYLE
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          {galleryData.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-gray-100 transition-all duration-300"
          >
            VIEW FULL GALLERY
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
