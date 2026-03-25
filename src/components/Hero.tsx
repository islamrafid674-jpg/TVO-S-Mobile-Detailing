import { motion } from 'motion/react';
import { ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Background Image with Slow Zoom */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://www.mirrorimagedetailingwv.com/images/car-detailing-10.webp" 
          alt="Luxury Car Detailing" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black"></div>
      </motion.div>

      <div className="relative z-10 w-full flex flex-col items-center text-center px-6 sm:px-8 mt-16 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 md:mb-8 inline-flex items-center gap-2 md:gap-3 border border-white/10 px-4 py-2 md:px-5 md:py-2 rounded-full bg-black/20 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/80 font-medium">Mobile Service • Professional Results</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-6xl sm:text-7xl md:text-[8vw] lg:text-[7vw] text-white mb-4 md:mb-6 leading-[0.9] md:leading-[0.85] tracking-tighter font-light uppercase"
        >
          The Art Of <br />
          <span className="italic text-gold font-medium tracking-normal pr-2 md:pr-4">Detailing</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-gray-400 max-w-xl mb-10 md:mb-14 font-light leading-relaxed tracking-wide px-4 sm:px-0"
        >
          Premium mobile detailing, paint correction, and ceramic coating — delivered directly to your doorstep.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xs sm:max-w-none mx-auto sm:w-auto"
        >
          <Link 
            to="/contact" 
            className="w-full sm:w-auto bg-gold text-black px-8 md:px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-white transition-all duration-500 flex items-center justify-center gap-3 group"
          >
            Book Now
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a 
            href="tel:+17025873143" 
            className="w-full sm:w-auto border border-white/20 bg-transparent text-white px-8 md:px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-all duration-500 flex items-center justify-center gap-3"
          >
            <Phone size={14} />
            Call / Text Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500">Scroll to explore</span>
        <motion.div 
          animate={{ height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-white/20 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gold"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
