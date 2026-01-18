import React from 'react';
import { Reveal } from '../components/Reveal';
import { MINISTRIES } from '../constants';
import { ArrowRight } from 'lucide-react';

export const Ministries: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-brand-white min-h-screen text-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm">Connect & Serve</span>
            <h1 className="font-black text-6xl md:text-7xl text-brand-black mt-4 mb-8 uppercase leading-none">Our Ministries</h1>
            <p className="text-xl text-gray-600 font-medium">
              We are a body of believers with many parts. Find where you fit in the family.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {MINISTRIES.map((ministry, index) => (
            <Reveal key={ministry.id} delay={index * 0.1}>
              <div className="bg-gray-50 rounded-card overflow-hidden group hover:shadow-2xl transition-all duration-300 h-full flex flex-col relative border-2 border-transparent hover:border-brand-black">
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={ministry.image} 
                    alt={ministry.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/40 transition-colors" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-brand-white text-brand-black px-3 py-1 text-xs font-black uppercase tracking-widest rounded-sm">
                    {ministry.title.split(' ')[0]}
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="font-black text-2xl text-brand-black mb-4 uppercase">{ministry.title}</h3>
                  <p className="text-gray-600 mb-8 flex-grow font-medium leading-relaxed">
                    {ministry.description}
                  </p>
                  
                  <div className="mt-auto flex justify-between items-center pt-6 border-t border-gray-200">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Lead: <span className="text-brand-black">{ministry.leader}</span>
                    </div>
                    <button className="bg-brand-black text-white p-2 rounded-full transform translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                        <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};