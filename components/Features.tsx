import React from 'react';
import { FEATURES, REVIEWS } from '../constants';
import { Quote } from 'lucide-react';

const Features = () => {
  return (
    <section id="reviews" className="py-20 bg-coffee-900 text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Features */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">
              Why Kashmir Loves <span className="text-gold">Winterfell</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {FEATURES.map((feature, index) => (
                <div key={index} className="flex flex-col items-start p-4 border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                  <feature.icon className="text-gold w-8 h-8 mb-4" />
                  <h3 className="font-serif text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Reviews */}
          <div className="relative">
            <Quote className="absolute -top-6 -left-6 text-gold/20 w-24 h-24 transform -scale-x-100" />
            <div className="space-y-6">
              {REVIEWS.map((review, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/5">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className="w-4 h-4 text-gold">★</div>
                    ))}
                  </div>
                  <p className="font-sans text-gray-200 italic mb-4">"{review.text}"</p>
                  <p className="font-serif text-gold font-bold text-sm">— {review.author}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
