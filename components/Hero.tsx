import React from 'react';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?random=1"
          alt="Winterfell Cafe Ambience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-coffee-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <span className="inline-block py-1 px-3 border border-gold/50 text-gold text-xs tracking-[0.3em] uppercase mb-6 animate-fade-in-up">
          Est. Srinagar
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 tracking-tight leading-tight drop-shadow-lg">
          {BUSINESS_DETAILS.name}
        </h1>
        <p className="font-sans text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto italic font-light">
          "{BUSINESS_DETAILS.tagline}"
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="group relative px-8 py-4 bg-gold text-coffee-900 font-serif font-bold uppercase tracking-wider overflow-hidden transition-all hover:bg-white hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Menu <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a
            href={BUSINESS_DETAILS.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 border-2 border-white text-white font-serif font-bold uppercase tracking-wider hover:bg-white hover:text-coffee-900 transition-all"
          >
            <span className="flex items-center gap-2">
              <MapPin size={18} /> Get Directions
            </span>
          </a>

          <a
            href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
            className="md:hidden w-full flex items-center justify-center gap-2 px-8 py-4 bg-coffee-800 text-white font-serif font-bold uppercase tracking-wider mt-2 border border-coffee-700"
          >
            <Phone size={18} /> Call Now
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
