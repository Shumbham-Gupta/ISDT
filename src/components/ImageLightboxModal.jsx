import React from 'react';
import { X, ZoomIn, MapPin } from 'lucide-react';
import { useModals } from '../context/ModalContext';
import { motion } from 'framer-motion';

export const ImageLightboxModal = () => {
  const { selectedImage, closeLightbox } = useModals();

  if (!selectedImage) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      onClick={closeLightbox}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative max-w-4xl w-full bg-[#12161c] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeLightbox}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white transition"
        >
          <X size={20} />
        </button>

        <div className="relative aspect-video max-h-[70vh] w-full bg-black flex items-center justify-center overflow-hidden">
          <img
            src={selectedImage.src || selectedImage.image}
            alt={selectedImage.title || "Campus Gallery"}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 text-white bg-[#1A202C]">
          <div className="text-xs font-bold text-[#E67E22] uppercase tracking-wider mb-1">
            {selectedImage.category || "ISDC Campus & Sports Infrastructure"}
          </div>
          <h3 className="text-lg font-bold font-serif text-white">
            {selectedImage.title}
          </h3>
          <p className="text-xs text-gray-300 mt-1">
            {selectedImage.subtitle || selectedImage.desc || selectedImage.spec}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
