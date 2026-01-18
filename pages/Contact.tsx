import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="pt-32 pb-20 bg-brand-white min-h-screen text-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
            <div className="mb-16">
                <h1 className="font-black text-6xl md:text-8xl text-brand-black mb-4 uppercase leading-none">Get In<br /><span className="text-brand-gold">Touch</span></h1>
            </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <Reveal>
            <div className="bg-brand-black text-white rounded-card p-12 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl" />
              
              <h2 className="font-black text-3xl mb-12 uppercase">Contact Info</h2>
              
              <div className="space-y-10">
                <div className="flex items-start">
                  <div className="bg-brand-gold p-4 rounded-lg mr-6">
                    <MapPin className="text-brand-black h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-2 uppercase tracking-wide">Our Location</h3>
                    <p className="text-gray-400 font-medium text-lg">123 Faith Avenue<br />Nairobi, Kenya</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-brand-blue p-4 rounded-lg mr-6">
                    <Phone className="text-brand-black h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-2 uppercase tracking-wide">Phone</h3>
                    <p className="text-gray-400 font-medium text-lg">+254 700 000 000</p>
                    <p className="text-gray-400 font-medium text-lg">+254 711 000 000</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-brand-red p-4 rounded-lg mr-6">
                    <Mail className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-2 uppercase tracking-wide">Email</h3>
                    <p className="text-gray-400 font-medium text-lg">info@pceabustani.org</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="bg-gray-50 p-12 rounded-card shadow-lg border border-gray-100">
              <h2 className="font-black text-3xl text-brand-black mb-8 uppercase">Send a Message</h2>
              
              <div className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-black text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 rounded-lg bg-white border-2 border-gray-200 focus:border-brand-black focus:ring-0 outline-none transition-all font-bold text-gray-900"
                    placeholder="JOHN DOE"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-black text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 rounded-lg bg-white border-2 border-gray-200 focus:border-brand-black focus:ring-0 outline-none transition-all font-bold text-gray-900"
                    placeholder="JOHN@EXAMPLE.COM"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-black text-gray-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 rounded-lg bg-white border-2 border-gray-200 focus:border-brand-black focus:ring-0 outline-none transition-all resize-none font-bold text-gray-900"
                    placeholder="HOW CAN WE HELP?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-black text-white font-black py-5 rounded-lg hover:bg-brand-gold hover:text-brand-black transition-all duration-300 flex items-center justify-center space-x-2 uppercase tracking-widest"
                >
                  <span>{status === 'success' ? 'Message Sent!' : 'Send Message'}</span>
                  {status !== 'success' && <Send size={18} />}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
};