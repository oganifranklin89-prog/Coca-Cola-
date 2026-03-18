import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white min-h-screen font-sans transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image/Video Placeholder */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=2065&auto=format&fit=crop"
            alt="People enjoying Coca-Cola"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 text-white drop-shadow-2xl"
            style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
          >
            Open Happiness
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-medium"
          >
            Experience the refreshing taste that brings people together. Share a Coke, share a moment.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/products"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,0,0,0.4)] flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Explore Flavors <ArrowRight size={20} />
            </Link>
            <Link
              to="/campaigns"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all w-full sm:w-auto justify-center flex items-center gap-2"
            >
              <Play size={20} fill="currentColor" /> Watch Campaign
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 bg-gray-50 dark:bg-zinc-950 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Match</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">From the classic taste you love to exciting new zero-sugar options.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gradient-to-b dark:from-red-900/20 dark:to-black border border-gray-200 dark:border-red-500/20 shadow-xl dark:shadow-none rounded-3xl p-8 text-center group relative overflow-hidden transition-colors duration-300"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Heart className="text-red-500" />
              </div>
              <img
                src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop"
                alt="Coca-Cola Classic"
                className="w-48 h-64 object-contain mx-auto mb-6 drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-2xl font-bold mb-2">Coca-Cola Classic</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">The authentic, original taste that refreshes like no other.</p>
              <Link to="/products" className="inline-block border border-gray-300 dark:border-white/30 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-zinc-900 dark:text-white px-6 py-2 rounded-full font-medium transition-colors">
                View Details
              </Link>
            </motion.div>

            {/* Product Card 2 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gradient-to-b dark:from-zinc-800/40 dark:to-black border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none rounded-3xl p-8 text-center group relative overflow-hidden transition-colors duration-300"
            >
              <img
                src="https://images.unsplash.com/photo-1596803244618-8dbee441d70b?q=80&w=1000&auto=format&fit=crop"
                alt="Coca-Cola Zero Sugar"
                className="w-48 h-64 object-contain mx-auto mb-6 drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-2xl font-bold mb-2">Zero Sugar</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">Zero sugar, zero calories, full Coca-Cola taste.</p>
              <Link to="/products" className="inline-block border border-gray-300 dark:border-white/30 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-zinc-900 dark:text-white px-6 py-2 rounded-full font-medium transition-colors">
                View Details
              </Link>
            </motion.div>

            {/* Product Card 3 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gradient-to-b dark:from-gray-300/20 dark:to-black border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none rounded-3xl p-8 text-center group relative overflow-hidden transition-colors duration-300"
            >
              <img
                src="https://images.unsplash.com/photo-1629203851288-7ececa5f05e3?q=80&w=1000&auto=format&fit=crop"
                alt="Diet Coke"
                className="w-48 h-64 object-contain mx-auto mb-6 drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-2xl font-bold mb-2">Diet Coke</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">Crisp, refreshing, and undeniably Diet Coke.</p>
              <Link to="/products" className="inline-block border border-gray-300 dark:border-white/30 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-zinc-900 dark:text-white px-6 py-2 rounded-full font-medium transition-colors">
                View Details
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.8)_0%,transparent_70%)] blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Moments that <br/><span className="text-red-500 italic" style={{ fontFamily: 'Georgia, serif' }}>matter</span></h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Whether it's a family dinner, a night out with friends, or a quiet moment to yourself, Coca-Cola is there to make it special. We believe in the power of connection and the joy of sharing.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-lg">
                  <div className="bg-red-500/20 p-2 rounded-full text-red-500"><Star size={20} /></div>
                  Elevating everyday meals
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <div className="bg-red-500/20 p-2 rounded-full text-red-500"><Star size={20} /></div>
                  Fueling your passions and sports
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <div className="bg-red-500/20 p-2 rounded-full text-red-500"><Star size={20} /></div>
                  Creating memories that last
                </li>
              </ul>
              <Link to="/about" className="text-red-500 font-bold text-lg hover:text-red-400 flex items-center gap-2 group">
                Discover Our Story <ArrowRight size={20} className="transform group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop"
                  alt="Friends sharing a moment"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                  <div className="bg-white/90 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-white/10 p-6 rounded-2xl text-zinc-900 dark:text-white">
                    <p className="text-lg font-medium italic">"Nothing beats an ice-cold Coke on a summer day with my best friends."</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">— Sarah J.</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-red-600 rounded-full mix-blend-screen filter blur-2xl opacity-70"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-40"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Banner */}
      <section className="py-20 bg-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <span className="uppercase tracking-widest text-sm font-bold bg-black text-white px-4 py-1 rounded-full mb-6 inline-block">Limited Time</span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tighter">Share a Coke</h2>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-medium">
            Personalize your bottle and share the magic with someone special. Find your name or customize one today!
          </p>
          <Link
            to="/campaigns"
            className="bg-black hover:bg-zinc-900 text-white px-10 py-5 rounded-full font-bold text-xl transition-transform transform hover:scale-105 inline-block shadow-2xl"
          >
            Create Your Bottle
          </Link>
        </div>
      </section>
    </div>
  );
}
