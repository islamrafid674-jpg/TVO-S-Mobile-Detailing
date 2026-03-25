import { motion } from 'motion/react';
import { ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-48 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://www.superiorcarwashsupply.com/images/640/Blog/car%20detailing.jpg" 
          alt="Luxury Car Detail" 
          className="w-full h-full object-cover opacity-30 grayscale-[50%]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-[1px] h-16 md:h-24 bg-gradient-to-b from-transparent to-gold mb-8 md:mb-12"
        ></motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[8rem] text-white mb-6 md:mb-8 leading-[0.85] tracking-tighter font-light"
        >
          Upgrade Your <br />
          <span className="italic text-white/50 tracking-normal pr-2 md:pr-4">Standard.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-gray-400 font-light tracking-widest uppercase text-[10px] md:text-sm mb-10 md:mb-16 max-w-xl"
        >
          Experience the pinnacle of automotive care.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link 
            to="/contact" 
            className="w-full sm:w-auto bg-white text-black px-8 sm:px-12 py-4 sm:py-5 text-[10px] font-semibold uppercase tracking-[0.3em] hover:bg-gold hover:text-black transition-all duration-500 flex items-center justify-center gap-4 group"
          >
            Book Now
            <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
          </Link>
          <a 
            href="tel:+17025873143" 
            className="w-full sm:w-auto border border-white/20 bg-transparent text-white px-8 sm:px-12 py-4 sm:py-5 text-[10px] font-semibold uppercase tracking-[0.3em] hover:border-gold hover:text-gold transition-all duration-500 flex items-center justify-center gap-3"
          >
            <Phone size={14} />
            Text Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
