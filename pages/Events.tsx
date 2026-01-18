import React from 'react';
import { Reveal } from '../components/Reveal';
import { UPCOMING_EVENTS } from '../constants';
import { Clock, MapPin } from 'lucide-react';

export const Events: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-brand-black min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-20 border-b border-gray-800 pb-10">
            <h1 className="font-black text-6xl md:text-8xl text-white mb-4 uppercase leading-none">Upcoming<br/><span className="text-brand-blue">Events</span></h1>
          </div>
        </Reveal>

        <div className="space-y-16">
          {UPCOMING_EVENTS.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.1}>
              <div className="group relative grid grid-cols-1 md:grid-cols-12 gap-0 rounded-card overflow-hidden bg-brand-darkGray">
                {/* Date Block */}
                <div className="md:col-span-2 bg-brand-gold text-brand-black flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-sm font-black uppercase tracking-widest">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                    <span className="text-5xl font-black leading-none">{new Date(event.date).getDate()}</span>
                </div>

                {/* Content Block */}
                <div className="md:col-span-6 p-8 md:p-10 flex flex-col justify-center">
                    <h3 className="font-black text-3xl md:text-4xl text-white mb-4 uppercase tracking-tight group-hover:text-brand-blue transition-colors">{event.title}</h3>
                    <p className="text-gray-400 font-medium mb-6 leading-relaxed border-l-2 border-gray-700 pl-4">
                        {event.description}
                    </p>
                    <div className="flex flex-wrap gap-6 text-sm font-bold uppercase tracking-wider text-gray-300">
                        <div className="flex items-center">
                            <Clock size={18} className="mr-2 text-brand-gold" />
                            {event.time}
                        </div>
                        <div className="flex items-center">
                            <MapPin size={18} className="mr-2 text-brand-gold" />
                            {event.location}
                        </div>
                    </div>
                </div>

                {/* Image Block */}
                <div className="md:col-span-4 relative h-64 md:h-auto overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover absolute inset-0 opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-brand-darkGray/80 md:to-brand-darkGray/0"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};