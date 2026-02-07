import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { Instagram } from 'lucide-react';

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 text-center mb-12">
        <h2 className="font-serif text-4xl text-coffee-900 font-bold mb-4">Life at Winterfell</h2>
        <p className="text-coffee-600">Follow the vibe on Instagram</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 auto-rows-[200px]">
        {GALLERY_IMAGES.map((img, index) => (
          <div 
            key={index} 
            className={`relative group overflow-hidden ${
              index === 2 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''
            }`}
          >
            <img 
              src={img} 
              alt={`Gallery ${index + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Instagram className="text-white w-8 h-8" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
