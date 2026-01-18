import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SERMONS } from '../constants';
import { BookOpen, Calendar, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sermon } from '../types';

export const Sermons: React.FC = () => {
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

  return (
    <div className="pt-32 pb-20 bg-brand-black min-h-screen text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-20">
            <span className="text-brand-gold font-bold uppercase tracking-widest text-sm">Media Library</span>
            <h1 className="font-black text-6xl md:text-7xl text-white mt-4 uppercase leading-none">Sermons</h1>
          </div>
        </Reveal>

        {/* Featured Latest Sermon */}
        <Reveal>
          <div 
            className="mb-24 relative rounded-card overflow-hidden shadow-2xl group cursor-pointer h-[600px] border border-gray-800"
            onClick={() => setSelectedSermon(SERMONS[0])}
          >
             <img 
               src="https://picsum.photos/id/1076/1200/800" 
               alt="Featured Sermon" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
             
             <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full max-w-4xl">
               <span className="inline-block px-4 py-1 bg-brand-red text-white text-xs font-black uppercase tracking-widest rounded-sm mb-6">
                 New Series
               </span>
               <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase leading-none">Walking in Victory: Overcoming Fear</h2>
               <div className="flex items-center text-gray-300 text-sm font-bold uppercase tracking-wider space-x-8 mb-10">
                 <span className="flex items-center"><User size={18} className="mr-2 text-brand-gold" /> Rev. Peter Njoroge</span>
                 <span className="flex items-center"><Calendar size={18} className="mr-2 text-brand-gold" /> Nov 26, 2023</span>
               </div>
               <button className="bg-brand-white text-brand-black px-10 py-4 rounded-lg font-black uppercase tracking-wider flex items-center hover:bg-brand-gold transition-colors text-sm">
                 <BookOpen size={20} className="mr-3 fill-current" /> Read Sermon
               </button>
             </div>
          </div>
        </Reveal>

        {/* Sermon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERMONS.map((sermon, index) => (
            <Reveal key={sermon.id} delay={index * 0.1}>
              <div 
                className="bg-brand-darkGray rounded-card overflow-hidden hover:translate-y-[-10px] transition-all duration-300 group shadow-xl cursor-pointer"
                onClick={() => setSelectedSermon(sermon)}
              >
                <div className="relative aspect-video">
                  <img 
                    src={sermon.thumbnail} 
                    alt={sermon.title} 
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-brand-gold/90 rounded-full flex items-center justify-center transform scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                        <BookOpen className="text-brand-black fill-current ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-black text-brand-blue uppercase tracking-widest">{sermon.series}</span>
                    <span className="text-xs text-gray-500 font-bold">{sermon.date}</span>
                  </div>
                  <h3 className="font-bold text-xl text-white mb-2 uppercase leading-tight group-hover:text-brand-gold transition-colors">{sermon.title}</h3>
                  <p className="text-gray-400 text-sm font-medium">{sermon.speaker}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Reading Modal */}
      <AnimatePresence>
        {selectedSermon && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-black/90 backdrop-blur-md"
              onClick={() => setSelectedSermon(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white text-brand-black w-full max-w-3xl max-h-[85vh] rounded-card shadow-2xl relative flex flex-col z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="p-8 border-b border-gray-100 bg-gray-50 flex justify-between items-start">
                <div>
                   <span className="text-brand-blue font-black uppercase tracking-widest text-xs mb-2 block">{selectedSermon.series}</span>
                   <h2 className="font-black text-3xl uppercase leading-none mb-4">{selectedSermon.title}</h2>
                   <div className="flex gap-6 text-sm font-bold text-gray-500 uppercase tracking-wide">
                     <span className="flex items-center"><User size={16} className="mr-2 text-brand-gold" /> {selectedSermon.speaker}</span>
                     <span className="flex items-center"><Calendar size={16} className="mr-2 text-brand-gold" /> {selectedSermon.date}</span>
                   </div>
                </div>
                <button 
                  onClick={() => setSelectedSermon(null)}
                  className="bg-gray-200 p-2 rounded-full hover:bg-brand-red hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 overflow-y-auto leading-relaxed text-lg text-gray-700">
                <div className="prose prose-lg max-w-none">
                  {selectedSermon.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-6">{paragraph}</p>
                  ))}
                </div>
              </div>
              
              {/* Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 text-center">
                 <p className="text-sm text-gray-400 font-medium">© P.C.E.A Bustani. All rights reserved.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};