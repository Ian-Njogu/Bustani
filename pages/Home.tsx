import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { ArrowRight, Calendar, BookOpen, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section - High Contrast */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-black">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 opacity-40 grayscale"
          style={{ backgroundImage: 'url("https://picsum.photos/id/1029/1920/1080")' }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/80 z-0" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <Reveal>
            <h1 className="font-black text-6xl md:text-8xl text-white mb-2 uppercase tracking-tighter leading-[0.9]">
              P.C.E.A <span className="text-brand-gold">Bustani</span>
            </h1>
            <h2 className="font-extrabold text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-brand-white to-gray-400 uppercase tracking-tight mb-8">
              Bold Faith. Living Hope.
            </h2>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-medium max-w-2xl mx-auto leading-relaxed">
              We are a community driven by the Gospel, connecting people to Christ through authentic worship and service.
            </p>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-10 py-4 bg-brand-white text-brand-black font-black uppercase tracking-wider rounded-lg hover:bg-brand-gold transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Plan Your Visit
              </Link>
              <Link to="/sermons" className="px-10 py-4 bg-transparent border-2 border-brand-white text-brand-white font-black uppercase tracking-wider rounded-lg hover:bg-brand-white hover:text-brand-black transition-all duration-300 transform hover:scale-105 flex items-center justify-center group">
                Read Sermons <BookOpen className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-brand-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Intro / Mission Statement - High Contrast Block */}
      <section className="py-32 bg-brand-white text-brand-black relative overflow-hidden">
        {/* Abstract Geo Pattern */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-100/50 skew-x-12 transform translate-x-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-gold transform translate-x-4 translate-y-4 rounded-card transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
                <img 
                  src="https://picsum.photos/id/1016/800/800" 
                  alt="Worship" 
                  className="rounded-card shadow-2xl relative z-10 w-full object-cover aspect-square grayscale group-hover:grayscale-0 transition-all duration-500" 
                />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <span className="block text-brand-red font-black uppercase tracking-widest text-sm mb-4">Who We Are</span>
                <h2 className="font-black text-5xl md:text-6xl text-brand-black mb-8 leading-none uppercase">
                  A Family<br/>of <span className="text-brand-blue">Believers</span>
                </h2>
                <p className="text-lg text-gray-800 mb-6 leading-relaxed font-medium">
                  At P.C.E.A Bustani, we don't just attend church; we are the church. We believe in high-energy worship, deep biblical teaching, and a relentless passion to serve our city.
                </p>
                <Link to="/about" className="inline-flex items-center font-bold text-brand-black border-b-4 border-brand-gold hover:text-brand-gold transition-colors text-lg uppercase tracking-wide">
                  Our Story <ArrowRight className="ml-2" size={20} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick Access Grid - Dark Theme */}
      <section className="py-32 bg-brand-darkGray text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-20 text-center">
                <Reveal>
                    <h2 className="font-black text-5xl md:text-7xl uppercase mb-4 tracking-tighter">Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-green">Involved</span></h2>
                </Reveal>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Reveal delay={0.1}>
              <Link to="/events" className="group block h-full bg-brand-black rounded-card overflow-hidden relative hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-black/90 z-10"></div>
                <img src="https://picsum.photos/id/433/600/800" alt="Events" className="w-full h-96 object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="bg-brand-red w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                    <Calendar className="text-white" size={24} />
                  </div>
                  <h3 className="font-black text-2xl uppercase mb-2">Upcoming Events</h3>
                  <p className="text-gray-400 text-sm font-medium mb-4">Join us for fellowship and worship.</p>
                  <span className="text-brand-white font-bold text-sm uppercase tracking-widest flex items-center">View Calendar <ArrowRight size={16} className="ml-2" /></span>
                </div>
              </Link>
            </Reveal>
            
            {/* Card 2 */}
            <Reveal delay={0.2}>
              <Link to="/ministries" className="group block h-full bg-brand-black rounded-card overflow-hidden relative hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-black/90 z-10"></div>
                <img src="https://picsum.photos/id/514/600/800" alt="Ministries" className="w-full h-96 object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="bg-brand-blue w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                    <Users className="text-white" size={24} />
                  </div>
                  <h3 className="font-black text-2xl uppercase mb-2">Our Ministries</h3>
                  <p className="text-gray-400 text-sm font-medium mb-4">Find your place to serve and grow.</p>
                  <span className="text-brand-white font-bold text-sm uppercase tracking-widest flex items-center">Connect <ArrowRight size={16} className="ml-2" /></span>
                </div>
              </Link>
            </Reveal>

            {/* Card 3 */}
            <Reveal delay={0.3}>
              <Link to="/sermons" className="group block h-full bg-brand-black rounded-card overflow-hidden relative hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-black/90 z-10"></div>
                <img src="https://picsum.photos/id/129/600/800" alt="Sermons" className="w-full h-96 object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="bg-brand-gold w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                    <BookOpen className="text-brand-black" size={24} />
                  </div>
                  <h3 className="font-black text-2xl uppercase mb-2">Latest Sermons</h3>
                  <p className="text-gray-400 text-sm font-medium mb-4">Read life-changing messages.</p>
                  <span className="text-brand-white font-bold text-sm uppercase tracking-widest flex items-center">Read Now <ArrowRight size={16} className="ml-2" /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scripture/Quote - Bold Graphic */}
      <section className="py-40 bg-brand-gold text-brand-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg width="100%" height="100%">
                <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="2" fill="currentColor" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#pattern-circles)" />
            </svg>
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="font-black text-4xl md:text-7xl mb-8 leading-tight uppercase">
              "For I know the plans I have for you... plans to give you hope and a future."
            </h2>
            <div className="inline-block bg-brand-black text-white px-6 py-2 rounded-full font-bold tracking-widest uppercase">
              Jeremiah 29:11
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};