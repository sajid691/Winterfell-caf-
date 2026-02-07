import React from 'react';
import { Coffee, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-coffee-900 text-white/60 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        <div className="flex justify-center items-center gap-2 mb-6 text-gold">
          <Coffee size={32} />
          <span className="font-serif text-3xl font-bold text-white tracking-widest">WINTERFELL</span>
        </div>
        
        <p className="font-sans italic mb-8 max-w-md mx-auto">
          "{BUSINESS_DETAILS.tagline}"
        </p>

        <div className="flex justify-center gap-6 mb-10">
          <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-gold hover:text-coffee-900 hover:border-gold transition-all">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-gold hover:text-coffee-900 hover:border-gold transition-all">
            <Facebook size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm mb-12 border-b border-white/10 pb-12">
          <div>
            <h4 className="font-serif text-white mb-4 uppercase tracking-wider">Find Us</h4>
            <p>Boulevard Road</p>
            <p>Srinagar, Kashmir</p>
          </div>
          <div>
             <h4 className="font-serif text-white mb-4 uppercase tracking-wider">Opening Hours</h4>
             <p>{BUSINESS_DETAILS.hours}</p>
          </div>
          <div>
             <h4 className="font-serif text-white mb-4 uppercase tracking-wider">Contact</h4>
             <p>{BUSINESS_DETAILS.phone}</p>
             <p>hello@winterfellcafe.com</p>
          </div>
        </div>

        <div className="text-xs">
          <p>&copy; {new Date().getFullYear()} Winterfell Café. All rights reserved.</p>
          <p className="mt-2 text-white/20">Designed with ❤️ for Kashmir.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
