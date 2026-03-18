import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Check } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Coca-Cola Classic',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop',
    flavor: 'Original',
    sugar: 'Regular',
    size: '330ml Can',
    description: 'The authentic, original taste that refreshes like no other.',
    ingredients: ['Carbonated Water', 'Sugar', 'Color (Caramel E150d)', 'Phosphoric Acid', 'Natural Flavorings including Caffeine'],
    nutrition: { calories: '139kcal', sugar: '35g', sodium: '0mg' },
    pairing: 'Perfect with a classic burger and fries.'
  },
  {
    id: 2,
    name: 'Coca-Cola Zero Sugar',
    image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?q=80&w=1000&auto=format&fit=crop',
    flavor: 'Original',
    sugar: 'Zero',
    size: '500ml Bottle',
    description: 'Zero sugar, zero calories, full Coca-Cola taste.',
    ingredients: ['Carbonated Water', 'Color (Caramel E150d)', 'Phosphoric Acid', 'Sweeteners (Aspartame, Acesulfame K)', 'Natural Flavorings including Caffeine', 'Acidity Regulator (Sodium Citrate)'],
    nutrition: { calories: '1.5kcal', sugar: '0g', sodium: '10mg' },
    pairing: 'Great with a fresh salad or grilled chicken.'
  },
  {
    id: 3,
    name: 'Diet Coke',
    image: 'https://images.unsplash.com/photo-1629203851288-7ececa5f05e3?q=80&w=1000&auto=format&fit=crop',
    flavor: 'Original',
    sugar: 'Zero',
    size: '330ml Can',
    description: 'Crisp, refreshing, and undeniably Diet Coke.',
    ingredients: ['Carbonated Water', 'Color (Caramel E150d)', 'Sweeteners (Aspartame, Acesulfame K)', 'Phosphoric Acid', 'Citric Acid', 'Natural Flavorings including Caffeine'],
    nutrition: { calories: '1.3kcal', sugar: '0g', sodium: '0mg' },
    pairing: 'Ideal for a light lunch or afternoon pick-me-up.'
  },
  {
    id: 4,
    name: 'Cherry Coke',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop', // Placeholder
    flavor: 'Cherry',
    sugar: 'Regular',
    size: '500ml Bottle',
    description: 'The classic Coca-Cola taste with a sweet cherry twist.',
    ingredients: ['Carbonated Water', 'Sugar', 'Color (Caramel E150d)', 'Phosphoric Acid', 'Natural Flavorings including Caffeine'],
    nutrition: { calories: '145kcal', sugar: '38g', sodium: '0mg' },
    pairing: 'Pairs beautifully with dark chocolate desserts.'
  },
  {
    id: 5,
    name: 'Vanilla Coke',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop', // Placeholder
    flavor: 'Vanilla',
    sugar: 'Regular',
    size: '330ml Can',
    description: 'Smooth vanilla flavor blended with classic Coca-Cola.',
    ingredients: ['Carbonated Water', 'Sugar', 'Color (Caramel E150d)', 'Phosphoric Acid', 'Natural Flavorings including Caffeine'],
    nutrition: { calories: '142kcal', sugar: '36g', sodium: '0mg' },
    pairing: 'Enjoy with a scoop of vanilla ice cream for a float.'
  },
  {
    id: 6,
    name: 'Coca-Cola Zero Sugar Lemon',
    image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?q=80&w=1000&auto=format&fit=crop', // Placeholder
    flavor: 'Lemon',
    sugar: 'Zero',
    size: '500ml Bottle',
    description: 'Zero sugar Coca-Cola with a refreshing hint of lemon.',
    ingredients: ['Carbonated Water', 'Color (Caramel E150d)', 'Phosphoric Acid', 'Sweeteners', 'Natural Flavorings including Caffeine'],
    nutrition: { calories: '2kcal', sugar: '0g', sodium: '10mg' },
    pairing: 'Perfect for a hot summer day by the pool.'
  }
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const filters = ['All', 'Regular', 'Zero Sugar', 'Flavored'];

  const filteredProducts = products.filter(p => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Regular') return p.sugar === 'Regular';
    if (activeFilter === 'Zero Sugar') return p.sugar === 'Zero';
    if (activeFilter === 'Flavored') return p.flavor !== 'Original';
    return true;
  });

  return (
    <div className="bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-white pt-24 pb-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter uppercase">Our Products</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover our full range of refreshing beverages. Find your perfect flavor and size.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <div className="flex items-center gap-2 mr-4 text-gray-600 dark:text-gray-400">
            <Filter size={20} /> <span className="font-medium uppercase tracking-wider text-sm">Filter by:</span>
          </div>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter 
                  ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(255,0,0,0.5)] border border-red-600' 
                  : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white border border-gray-300 dark:border-white/10 shadow-sm dark:shadow-none'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden group hover:border-red-500/50 transition-colors shadow-xl dark:shadow-none"
            >
              <div className="p-8 relative h-80 flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 dark:from-zinc-900 dark:to-black">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-48 h-64 object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500 ${product.sugar === 'Zero' ? 'grayscale group-hover:grayscale-0' : ''}`}
                  referrerPolicy="no-referrer"
                />
                {product.sugar === 'Zero' && (
                  <span className="absolute top-4 right-4 bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
                    Zero Sugar
                  </span>
                )}
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>
                
                <button
                  onClick={() => setSelectedProduct(selectedProduct === product.id ? null : product.id)}
                  className="w-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 text-zinc-900 dark:text-white py-3 rounded-xl font-medium transition-colors flex justify-center items-center gap-2"
                >
                  {selectedProduct === product.id ? 'Hide Details' : 'Nutrition & Info'}
                </button>

                {/* Expanded Details */}
                <motion.div
                  initial={false}
                  animate={{ height: selectedProduct === product.id ? 'auto' : 0, opacity: selectedProduct === product.id ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 mt-6 border-t border-gray-200 dark:border-white/10 space-y-4 text-sm">
                    <div>
                      <h4 className="text-red-600 dark:text-red-500 font-semibold mb-1 uppercase tracking-wider text-xs">Nutrition (per 100ml)</h4>
                      <div className="grid grid-cols-3 gap-2 text-center bg-gray-50 dark:bg-white/5 rounded-lg p-3">
                        <div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">Calories</p>
                          <p className="font-bold">{product.nutrition.calories}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">Sugar</p>
                          <p className="font-bold">{product.nutrition.sugar}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">Sodium</p>
                          <p className="font-bold">{product.nutrition.sodium}</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-red-600 dark:text-red-500 font-semibold mb-1 uppercase tracking-wider text-xs">Ingredients</h4>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.ingredients.join(', ')}</p>
                    </div>
                    <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-500/20">
                      <h4 className="text-red-600 dark:text-red-400 font-semibold mb-1 flex items-center gap-2">
                        <Check size={16} /> Perfect Pairing
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 italic">{product.pairing}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
