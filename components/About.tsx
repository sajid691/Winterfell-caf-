import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-cream text-center px-4 relative">
       {/* Decorative snowflake/winter motif pattern background opacity-5 */}
      <div className="absolute inset-0 bg-winter-pattern opacity-5 pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="font-serif text-3xl md:text-4xl text-coffee-900 mb-8 font-bold">
          Our Story
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-10"></div>
        
        <p className="font-sans text-lg md:text-xl text-coffee-700 leading-relaxed mb-8">
          Here by the banks of the Dal, we brew the dreams of the North and serve brotherhood. 
          A place to relax, connect, and enjoy handcrafted food and coffee.
        </p>
        
        <p className="font-sans text-base text-coffee-600 leading-relaxed">
          Winterfell Café is more than just a coffee shop; it's a sanctuary from the cold, 
          a gathering place for friends, and a quiet corner for thinkers. Whether you're 
          a traveler seeking the warmth of Kashmiri hospitality or a local looking for 
          the perfect brew, our doors are always open.
        </p>

        <div className="mt-12 flex justify-center gap-8 text-coffee-800 opacity-80">
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl font-bold">2.4K+</span>
            <span className="text-xs uppercase tracking-widest mt-1">Happy Guests</span>
          </div>
          <div className="w-px h-12 bg-coffee-200"></div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl font-bold">4.3</span>
            <span className="text-xs uppercase tracking-widest mt-1">Star Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
