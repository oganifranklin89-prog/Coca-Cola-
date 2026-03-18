import { motion } from 'motion/react';
import { Heart, Globe, Leaf, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-white pt-24 pb-20 font-sans transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
            alt="Coca-Cola History"
            className="w-full h-full object-cover opacity-60 dark:opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-gray-50 dark:from-black/60 dark:via-black/40 dark:to-zinc-950"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tighter text-zinc-900 dark:text-white"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-800 dark:text-gray-300 font-medium"
            style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
          >
            Refreshing the world and making a difference since 1886.
          </motion.p>
        </div>
      </section>

      {/* Timeline / History */}
      <section className="py-24 bg-white dark:bg-black relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 uppercase tracking-wider">A Legacy of Refreshment</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-red-500/50 before:to-transparent">
            {/* Timeline Item 1 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-red-500 bg-white dark:bg-black text-red-600 dark:text-red-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="font-bold text-sm">1886</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-white/10 shadow-xl">
                <h3 className="font-bold text-2xl mb-2 text-red-600 dark:text-red-500">The Beginning</h3>
                <p className="text-gray-600 dark:text-gray-400">Dr. John S. Pemberton invents Coca-Cola in Atlanta, Georgia. It was first sold at Jacobs' Pharmacy for five cents a glass.</p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-red-500 bg-white dark:bg-black text-red-600 dark:text-red-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="font-bold text-sm">1915</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-white/10 shadow-xl">
                <h3 className="font-bold text-2xl mb-2 text-red-600 dark:text-red-500">The Contour Bottle</h3>
                <p className="text-gray-600 dark:text-gray-400">The iconic contour bottle is created to ensure Coca-Cola is recognized even in the dark or if shattered on the ground.</p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-red-500 bg-white dark:bg-black text-red-600 dark:text-red-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="font-bold text-sm">1971</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-white/10 shadow-xl">
                <h3 className="font-bold text-2xl mb-2 text-red-600 dark:text-red-500">Hilltop Commercial</h3>
                <p className="text-gray-600 dark:text-gray-400">"I'd Like to Buy the World a Coke" becomes a global anthem for peace and harmony, cementing the brand's association with happiness.</p>
              </div>
            </div>
            
            {/* Timeline Item 4 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-red-500 bg-white dark:bg-black text-red-600 dark:text-red-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="font-bold text-sm">2024</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-white/10 shadow-xl">
                <h3 className="font-bold text-2xl mb-2 text-red-600 dark:text-red-500">Real Magic</h3>
                <p className="text-gray-600 dark:text-gray-400">Continuing to unite and uplift people globally through shared moments and a commitment to a sustainable future.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Sustainability */}
      <section className="py-24 bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-8 uppercase tracking-wider">Our Purpose & Vision</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                Our purpose is to refresh the world and make a difference. We aim to craft the brands and choice of drinks that people love, to refresh them in body & spirit.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 dark:bg-red-600/20 p-3 rounded-xl text-red-600 dark:text-red-500 mt-1">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Loved Brands</h4>
                    <p className="text-gray-600 dark:text-gray-400">Crafting beverages that bring joy and refreshment to billions.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 dark:bg-red-600/20 p-3 rounded-xl text-red-600 dark:text-red-500 mt-1">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Done Sustainably</h4>
                    <p className="text-gray-600 dark:text-gray-400">Building a more sustainable future for our business and the planet.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 dark:bg-red-600/20 p-3 rounded-xl text-red-600 dark:text-red-500 mt-1">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">For a Better Shared Future</h4>
                    <p className="text-gray-600 dark:text-gray-400">Investing in our people and communities to create positive change.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-gray-100 dark:from-zinc-900 dark:to-black p-10 rounded-3xl border border-gray-200 dark:border-white/10 relative overflow-hidden shadow-xl dark:shadow-none">
              <div className="absolute top-0 right-0 p-8 opacity-10 text-green-600 dark:text-green-500">
                <Leaf size={120} />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-green-600 dark:text-green-500">World Without Waste</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">
                We have a responsibility to help solve the global packaging waste crisis. That's why we've launched our World Without Waste initiative.
              </p>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <strong>Design:</strong> Make 100% of our packaging recyclable globally by 2025.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <strong>Collect:</strong> Collect and recycle a bottle or can for every one we sell by 2030.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <strong>Partner:</strong> Bring people together to support a healthy, debris-free environment.
                </li>
              </ul>
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition-colors">
                Learn More About Sustainability
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
