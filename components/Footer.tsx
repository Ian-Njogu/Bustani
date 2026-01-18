import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-darkGray text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-extrabold text-3xl text-white mb-6 uppercase tracking-tighter">
              P.C.E.A <span className="text-brand-gold">Bustani</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium">
              Bold faith. Modern worship. Unwavering hope. A community dedicated to the transformative power of the Gospel.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-brand-black p-3 rounded-full hover:bg-brand-gold hover:text-brand-black transition-colors"><Facebook size={18} /></a>
              <a href="#" className="bg-brand-black p-3 rounded-full hover:bg-brand-gold hover:text-brand-black transition-colors"><Twitter size={18} /></a>
              <a href="#" className="bg-brand-black p-3 rounded-full hover:bg-brand-gold hover:text-brand-black transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-brand-gold font-black uppercase tracking-widest mb-6 text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">ABOUT US</Link></li>
              <li><Link to="/ministries" className="hover:text-brand-blue transition-colors">MINISTRIES</Link></li>
              <li><Link to="/events" className="hover:text-brand-blue transition-colors">EVENTS</Link></li>
              <li><Link to="/sermons" className="hover:text-brand-blue transition-colors">SERMONS</Link></li>
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h4 className="text-brand-gold font-black uppercase tracking-widest mb-6 text-sm">Ministries</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li><Link to="/ministries" className="hover:text-brand-blue transition-colors">YOUTH</Link></li>
              <li><Link to="/ministries" className="hover:text-brand-blue transition-colors">WOMAN'S GUILD</Link></li>
              <li><Link to="/ministries" className="hover:text-brand-blue transition-colors">PCMF</Link></li>
              <li><Link to="/ministries" className="hover:text-brand-blue transition-colors">CHURCH SCHOOL</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-gold font-black uppercase tracking-widest mb-6 text-sm">Visit Us</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-brand-blue shrink-0" />
                <span className="text-gray-300">123 Faith Avenue,<br />Nairobi, Kenya</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-brand-blue shrink-0" />
                <span className="text-gray-300">+254 700 000 000</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-brand-blue shrink-0" />
                <span className="text-gray-300">info@pceabustani.org</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-bold tracking-wider">
          <p>&copy; {new Date().getFullYear()} P.C.E.A BUSTANI. ALL RIGHTS RESERVED.</p>
          <p className="flex items-center mt-4 md:mt-0">
            DESIGNED WITH <Heart size={12} className="text-brand-red mx-1 fill-current" />
          </p>
        </div>
      </div>
    </footer>
  );
};