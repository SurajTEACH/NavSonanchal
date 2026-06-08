// src/pages/Gallery.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Campus', 'Academics', 'Sports', 'Events', 'Technology'];

  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000', category: 'Campus', title: 'Main Building' },
    { id: 2, url: 'https://images.unsplash.com/photo-1427504494785-319ce8372605?q=80&w=1000', category: 'Academics', title: 'Library Study Session' },
    { id: 3, url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000', category: 'Technology', title: 'Computer Lab' },
    { id: 4, url: 'https://images.unsplash.com/photo-1460518451285-97b6aa326961?q=80&w=1000', category: 'Events', title: 'Annual Function' },
    { id: 5, url: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1000', category: 'Sports', title: 'Inter-school Football' },
    { id: 6, url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000', category: 'Events', title: 'Cultural Fest' },
    { id: 7, url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000', category: 'Campus', title: 'Campus Greenery' },
    { id: 8, url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000', category: 'Academics', title: 'Science Practical' },
    { id: 9, url: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1000', category: 'Technology', title: 'Robotics Workshop' },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Life at Nav Sonanchal</h1>
        <p className="text-slate-300 max-w-2xl mx-auto font-medium text-lg">
          Explore the vibrant campus life, academic excellence, and exciting events through our visual gallery.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-4 flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                filter === cat 
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                onClick={() => setSelectedImage(img)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-shadow"
              >
                <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full mb-2">
                      {img.category}
                    </span>
                    <h3 className="text-white font-bold text-xl flex items-center justify-between">
                      {img.title}
                      <ZoomIn size={20} className="text-amber-400" />
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImage.url} alt={selectedImage.title} className="w-full h-auto max-h-[85vh] object-contain rounded-lg shadow-2xl" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent rounded-b-lg">
                <span className="text-amber-400 font-bold text-sm">{selectedImage.category}</span>
                <h2 className="text-white text-2xl font-black">{selectedImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;