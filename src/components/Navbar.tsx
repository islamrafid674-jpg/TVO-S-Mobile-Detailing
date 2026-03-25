import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled ? 'bg-black/90 backdrop-blur-xl py-3 md:py-4 border-b border-white/5' : 'bg-transparent py-4 md:py-8'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center group">
            <img 
              src="https://i.imgur.com/mhl9dwA.png" 
              alt="TVO's Detailing Logo" 
              className="h-16 sm:h-20 md:h-28 lg:h-36 object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: 'About', path: '/about' },
              { name: 'Gallery', path: '/gallery' },
              { name: 'Testimonials', path: '/testimonials' }
            ].map((item) => (
              <Link 
                key={item.name}
                to={item.path} 
                className={`text-[11px] tracking-[0.2em] uppercase transition-all duration-500 relative group ${isActive(item.path) ? 'text-gold' : 'text-white/70 hover:text-white'}`}
              >
                {item.name}
                <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-[1px] bg-gold transition-all duration-500 ${isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-1/2'}`}></span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-8">
            <a href="tel:+17025873143" className="text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-gold transition-colors duration-500">
              +1 702-587-3143
            </a>
            <Link
              to="/contact"
              className="border border-gold/50 text-gold px-8 py-3 text-[10px] font-medium uppercase tracking-[0.3em] hover:bg-gold hover:text-black transition-all duration-500"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-white z-50 relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="flex flex-col gap-1.5 items-end">
              <span className={`h-px bg-white transition-all duration-300 ${mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-8'}`}></span>
              <span className={`h-px bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'w-6'}`}></span>
              <span className={`h-px bg-white transition-all duration-300 ${mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-1' : 'w-4'}`}></span>
            </div>
          </button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2940&auto=format&fit=crop')] opacity-10 bg-cover bg-center grayscale"></div>
            
            <nav className="flex flex-col items-center gap-8 relative z-10">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'About', path: '/about' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Testimonials', path: '/testimonials' },
                { name: 'Contact', path: '/contact' }
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                >
                  <Link 
                    to={item.path} 
                    onClick={() => setMobileMenuOpen(false)} 
                    className={`font-serif text-4xl tracking-widest uppercase transition-colors ${isActive(item.path) ? 'text-gold italic' : 'text-white hover:text-gold'}`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-12 flex flex-col items-center gap-6"
              >
                <a href="tel:+17025873143" className="text-sm tracking-[0.3em] uppercase text-gold">
                  +1 702-587-3143
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-gold text-gold px-12 py-4 text-xs font-medium uppercase tracking-[0.3em] hover:bg-gold hover:text-black transition-all duration-500"
                >
                  Book Now
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
