import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { videosData } from '../data/mock';

const VideoCard = ({ video, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden cursor-pointer"
    >
      <div className="aspect-video relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300" />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-gray-400 text-xs tracking-[0.2em] uppercase mb-2">
            WATCH NOW
          </p>
          <h3 className="text-white text-lg md:text-xl font-bold tracking-wide uppercase">
            {video.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

const VideoSection = () => {
  return (
    <section id="backstage" className="bg-black py-24 md:py-32 border-t border-gray-800">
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
            <p className="text-gray-500 text-sm tracking-[0.3em] uppercase mb-4">
              BACKSTAGE ACCESS
            </p>
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight">
              WATCH US WORK
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-md">
            Step behind the chair and discover the artistry that defines every cut.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videosData.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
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
            className="inline-block bg-transparent text-white px-10 py-4 text-sm font-bold tracking-[0.15em] uppercase border-2 border-white hover:bg-white hover:text-black transition-all duration-300"
          >
            VIEW ALL VIDEOS
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
