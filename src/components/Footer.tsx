import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-black text-zinc-900 dark:text-white py-12 border-t border-gray-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="text-red-600 dark:text-white font-bold text-4xl tracking-tighter transition-colors" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                Coca-Cola
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
              Open Happiness. Refreshing the world and making a difference since 1886.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider text-zinc-800 dark:text-gray-300">Explore</h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/products" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Our Products</Link></li>
              <li><Link to="/campaigns" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Campaigns</Link></li>
              <li><Link to="/about" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link to="/store-locator" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Find a Store</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider text-zinc-800 dark:text-gray-300">Support</h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider text-zinc-800 dark:text-gray-300">Newsletter</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Stay updated with our latest campaigns and offers.</p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg px-4 py-2 text-zinc-900 dark:text-white focus:outline-none focus:border-red-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} The Coca-Cola Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
