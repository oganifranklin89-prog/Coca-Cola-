import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Campaigns', path: '/campaigns' },
  ];

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome 
    ? 'bg-white/90 dark:bg-black/80 backdrop-blur-md shadow-lg py-3 border-b border-gray-200 dark:border-white/10' 
    : 'bg-transparent py-5 border-b border-transparent';
  const textColor = scrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white';
  const logoColor = scrolled || !isHome ? 'text-red-600 dark:text-white' : 'text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className={`${logoColor} font-bold text-3xl tracking-tighter transition-colors`} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                Coca-Cola
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-red-500 ${
                  location.pathname === link.path ? 'text-red-500' : textColor
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${textColor} hover:bg-gray-200 dark:hover:bg-white/10`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              to="/store-locator"
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-md"
            >
              <MapPin size={18} />
              <span>Find a Coke</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${textColor}`}
            >
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${textColor} hover:text-red-500 focus:outline-none`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-black/95 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-4 text-base font-medium border-b border-gray-100 dark:border-white/10 ${
                    location.pathname === link.path ? 'text-red-500' : 'text-zinc-900 dark:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/store-locator"
                  className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full font-medium transition-colors w-full shadow-md"
                >
                  <MapPin size={20} />
                  <span>Find a Coke Near You</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
