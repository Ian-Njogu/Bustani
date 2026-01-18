import React from 'react';
import { Reveal } from '../components/Reveal';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-20">
            <span className="text-brand-blue font-bold uppercase tracking-widest text-sm">About P.C.E.A Bustani</span>
            <h1 className="font-black text-6xl md:text-8xl text-white mt-4 uppercase leading-none">Our Story<span className="text-brand-gold">.</span></h1>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-32">
          <Reveal>
            <div className="relative">
                <div className="absolute top-4 -left-4 w-full h-full border-4 border-brand-white rounded-card z-0"></div>
                <img 
                src="https://picsum.photos/id/221/800/600" 
                alt="Church Building" 
                className="rounded-card shadow-2xl relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-500"
                />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="space-y-6 text-lg text-gray-300 font-medium leading-relaxed">
                <p>
                <span className="text-brand-white font-bold text-xl">P.C.E.A Bustani</span> started as a small fellowship gathering in the early 2000s. Driven by a passion to spread the gospel and serve the growing community, a handful of families began meeting in a temporary shelter.
                </p>
                <p>
                Through faith, prayer, and the generous giving of members, we laid the foundation for our current sanctuary in 2010. Over the years, we have seen God's faithfulness as our congregation has grown, ministries have expanded, and lives have been transformed.
                </p>
                <p>
                Today, Bustani stands as a beacon of hope, continuing the Presbyterian tradition of sound doctrine, orderly worship, and community service.
                </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="bg-brand-darkGray rounded-card p-10 md:p-20 text-white mb-32 relative overflow-hidden">
             {/* Decorative Elements */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl" />
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
              <div className="border-l-4 border-brand-gold pl-8">
                <h3 className="font-black text-3xl text-white mb-6 uppercase">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed text-lg font-medium">
                  To proclaim the Gospel of Jesus Christ, making disciples of all nations, baptizing them, and teaching them to observe all that Christ commanded.
                </p>
              </div>
              <div className="border-l-4 border-brand-blue pl-8">
                <h3 className="font-black text-3xl text-white mb-6 uppercase">Our Vision</h3>
                <p className="text-gray-300 leading-relaxed text-lg font-medium">
                  To be a spiritually mature, dynamic, and growing church, impacting society with the love of Christ.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-12">
            <h2 className="font-black text-5xl text-white uppercase tracking-tight">Leadership</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-brand-white rounded-card overflow-hidden group">
                <div className="relative overflow-hidden">
                    <img src={`https://picsum.photos/id/${100 + i}/400/400`} alt="Pastor" className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-medium">"Serving with gladness."</p>
                    </div>
                </div>
                <div className="p-8">
                  <h3 className="font-black text-2xl text-brand-black uppercase leading-none mb-2">Rev. Name Surname</h3>
                  <p className="text-brand-blue font-bold text-sm tracking-wider uppercase mb-4">{i === 1 ? 'Parish Minister' : i === 2 ? 'Associate Minister' : 'Youth Pastor'}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
};