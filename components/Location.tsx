import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Location = () => {
  return (
    <section id="contact" className="py-20 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 p-10 bg-coffee-900 text-white flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-8 text-gold">Visit Us</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Address</h3>
                    <p className="text-white/80 leading-relaxed text-sm">
                      {BUSINESS_DETAILS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <p className="text-white/80 text-sm">{BUSINESS_DETAILS.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Hours</h3>
                    <p className="text-white/80 text-sm">{BUSINESS_DETAILS.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <a 
                href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
                className="block w-full text-center py-3 bg-gold text-coffee-900 font-bold uppercase tracking-wider hover:bg-white transition-colors"
               >
                 Call to Reserve
               </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:w-2/3 min-h-[400px] relative">
            <iframe 
              title="Winterfell Cafe Location"
              width="100%" 
              height="100%" 
              frameBorder="0" 
              style={{ border: 0, minHeight: '400px' }} 
              src="https://maps.google.com/maps?q=Winterfell+Cafe+Boulevard+Road+Srinagar&t=&z=15&ie=UTF8&iwloc=&output=embed"
              allowFullScreen
              loading="lazy"
            ></iframe>
            
            <a 
              href={BUSINESS_DETAILS.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 bg-white text-coffee-900 px-4 py-2 text-sm font-bold shadow-lg flex items-center gap-2 hover:bg-gold transition-colors"
            >
              <MapPin size={16} /> Open in Google Maps
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;
