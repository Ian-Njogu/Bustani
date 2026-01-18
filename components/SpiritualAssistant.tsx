import React, { useState } from 'react';
import { generateSpiritualContent } from '../services/geminiService';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SpiritualAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse(null);
    try {
      const result = await generateSpiritualContent(prompt);
      setResponse(result);
    } catch (err) {
      setResponse("I'm having trouble connecting right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-brand-black text-white p-5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:bg-brand-gold hover:text-brand-black transition-colors flex items-center gap-2 group border-2 border-brand-gold"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Sparkles className="h-6 w-6 animate-pulse" />
        <span className="font-bold hidden group-hover:block whitespace-nowrap uppercase tracking-wider text-sm">Prayer Assistant</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-card shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh] border border-gray-200"
            >
              <div className="bg-brand-black p-5 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold p-1 rounded-full">
                    <Sparkles className="h-4 w-4 text-brand-black" />
                  </div>
                  <h3 className="font-black text-lg uppercase tracking-wide">Spiritual Helper</h3>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:text-brand-gold transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-grow bg-gray-50">
                {!response && !isLoading && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="mb-4 font-medium">How can I help you today?</p>
                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                      <button onClick={() => setPrompt("Give me a verse for anxiety")} className="text-xs font-bold bg-white border border-gray-300 px-4 py-2 rounded-full hover:bg-brand-gold hover:border-brand-gold hover:text-brand-black transition-all uppercase tracking-wide">Verse for anxiety</button>
                      <button onClick={() => setPrompt("Write a short prayer for my family")} className="text-xs font-bold bg-white border border-gray-300 px-4 py-2 rounded-full hover:bg-brand-gold hover:border-brand-gold hover:text-brand-black transition-all uppercase tracking-wide">Prayer for family</button>
                      <button onClick={() => setPrompt("What does the bible say about hope?")} className="text-xs font-bold bg-white border border-gray-300 px-4 py-2 rounded-full hover:bg-brand-gold hover:border-brand-gold hover:text-brand-black transition-all uppercase tracking-wide">Bible on Hope</button>
                    </div>
                  </div>
                )}

                {isLoading && (
                  <div className="flex justify-center items-center py-10 space-x-2">
                    <div className="w-2 h-2 bg-brand-black rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-brand-black rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-brand-black rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                )}

                {response && (
                  <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 prose prose-sm max-w-none text-gray-800">
                    <p className="whitespace-pre-wrap font-medium">{response}</p>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-200 bg-white">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask for a prayer..."
                    className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent font-medium"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !prompt.trim()}
                    className="bg-brand-black text-white p-3 rounded-lg hover:bg-brand-gold hover:text-brand-black disabled:opacity-50 transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};