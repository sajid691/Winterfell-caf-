import React from 'react';
import { MENU_ITEMS } from '../constants';

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-coffee-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest text-sm font-bold">Taste the Magic</span>
          <h2 className="font-serif text-4xl text-coffee-900 mt-2 font-bold">Winterfell Favorites</h2>
          <div className="w-16 h-1 bg-coffee-800 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-coffee-900/90 text-gold px-3 py-1 text-xs font-bold rounded-full">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-coffee-900 mb-2">{item.name}</h3>
                <p className="font-sans text-sm text-coffee-600 leading-relaxed mb-4 min-h-[40px]">
                  {item.description}
                </p>
                <button className="w-full py-2 border border-coffee-200 text-coffee-800 text-sm uppercase tracking-wider font-semibold hover:bg-coffee-900 hover:text-white transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-coffee-600 mb-6 italic">...and many more delicious options available at the café.</p>
          <a href="#contact" className="inline-block border-b-2 border-gold text-coffee-900 font-serif font-bold pb-1 hover:text-gold transition-colors">
            Download Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
