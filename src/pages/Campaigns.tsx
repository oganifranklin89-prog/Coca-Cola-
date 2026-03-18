import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Share2, Download, PlayCircle } from 'lucide-react';

export default function Campaigns() {
  const [name, setName] = useState('');
  const [generatedBottle, setGeneratedBottle] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setGeneratedBottle(true);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-white pt-24 pb-20 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter uppercase">Experiences</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Join the fun, share the magic, and be part of the Coca-Cola community.</p>
        </div>

        {/* Interactive Campaign: Share a Coke */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-red-100 to-white dark:from-red-900 dark:to-black rounded-3xl overflow-hidden border border-red-200 dark:border-red-500/30 shadow-2xl relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 dark:opacity-10"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 md:p-16 relative z-10 items-center">
              <div>
                <span className="uppercase tracking-widest text-sm font-bold bg-black dark:bg-white text-white dark:text-black px-4 py-1 rounded-full mb-6 inline-block">Featured Campaign</span>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 uppercase tracking-tighter">Share a Coke</h2>
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  Personalize a virtual Coca-Cola bottle with your name or the name of someone special. Share it online and spread the happiness!
                </p>
                
                {!generatedBottle ? (
                  <form onSubmit={handleGenerate} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Enter a Name</label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Sarah, John, Mom"
                        className="w-full bg-white/80 dark:bg-black/50 border border-gray-300 dark:border-white/20 rounded-xl px-6 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all text-lg shadow-sm"
                        required
                        maxLength={15}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-transform transform hover:scale-105 shadow-[0_0_20px_rgba(255,0,0,0.4)]"
                    >
                      Create My Bottle
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/80 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-white/10 p-8 rounded-2xl text-center shadow-lg"
                  >
                    <h3 className="text-2xl font-bold mb-4 text-green-600 dark:text-green-400">Your Bottle is Ready!</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6">Share it with {name} and make their day.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors">
                        <Share2 size={18} /> Share on Social
                      </button>
                      <button className="flex items-center justify-center gap-2 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 text-zinc-900 dark:text-white px-6 py-3 rounded-full font-medium transition-colors border border-gray-300 dark:border-white/20">
                        <Download size={18} /> Download Image
                      </button>
                    </div>
                    <button
                      onClick={() => { setGeneratedBottle(false); setName(''); }}
                      className="mt-6 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white underline"
                    >
                      Create another one
                    </button>
                  </motion.div>
                )}
              </div>
              
              <div className="relative flex justify-center items-center h-96">
                {/* Simulated Bottle */}
                <motion.div
                  animate={generatedBottle ? { rotateY: 360 } : { rotateY: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="relative w-48 h-[28rem] bg-gradient-to-b from-red-800 via-red-600 to-red-900 rounded-[3rem] shadow-2xl border-4 border-red-950 flex items-center justify-center overflow-hidden"
                >
                  {/* Bottle Cap */}
                  <div className="absolute top-0 w-16 h-6 bg-red-950 rounded-t-lg"></div>
                  {/* Bottle Label */}
                  <div className="absolute top-1/3 w-full h-32 bg-red-600 border-y-2 border-white/20 flex flex-col items-center justify-center shadow-inner">
                    <span className="text-white font-bold text-3xl tracking-tighter mb-2" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                      Coca-Cola
                    </span>
                    <div className="bg-white text-red-600 px-4 py-1 rounded-sm font-bold text-xl uppercase tracking-widest transform -rotate-3 shadow-md">
                      {generatedBottle ? name : 'YOUR NAME'}
                    </div>
                  </div>
                  {/* Highlights */}
                  <div className="absolute left-4 top-10 bottom-10 w-2 bg-white/20 rounded-full blur-sm"></div>
                  <div className="absolute right-8 top-20 bottom-20 w-4 bg-black/20 rounded-full blur-md"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Video / Media Campaigns */}
        <section>
          <h2 className="text-3xl font-bold mb-10 uppercase tracking-wider border-b border-gray-200 dark:border-white/10 pb-4">Latest Global Campaigns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Campaign 1 */}
            <div className="group cursor-pointer">
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1543258103-a62bdc069871?q=80&w=1000&auto=format&fit=crop"
                  alt="Real Magic Campaign"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <PlayCircle size={64} className="text-white/80 group-hover:text-white transition-colors" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">Real Magic</h3>
              <p className="text-gray-600 dark:text-gray-400">Celebrating the magic of human connection and the moments we share.</p>
            </div>

            {/* Campaign 2 */}
            <div className="group cursor-pointer">
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"
                  alt="Taste the Feeling"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <PlayCircle size={64} className="text-white/80 group-hover:text-white transition-colors" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">Taste the Feeling</h3>
              <p className="text-gray-600 dark:text-gray-400">Bringing to life the idea that drinking a Coca-Cola makes any moment special.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
