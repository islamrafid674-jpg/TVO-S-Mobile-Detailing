import { Phone, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StickyButtons() {
  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col gap-3 md:gap-4">
      <a 
        href="tel:+17025873143" 
        className="w-10 h-10 md:w-12 md:h-12 bg-black/80 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-500 shadow-2xl group relative"
        aria-label="Text Now"
      >
        <Phone size={16} className="md:w-[18px] md:h-[18px]" strokeWidth={1.5} />
        <span className="absolute right-full mr-4 md:mr-6 bg-black/90 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 md:px-4 md:py-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
          Text Now
        </span>
      </a>
      
      <Link 
        to="/contact" 
        className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-gold transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(189,160,92,0.3)] group relative"
        aria-label="Book Now"
      >
        <Calendar size={16} className="md:w-[18px] md:h-[18px]" strokeWidth={1.5} />
        <span className="absolute right-full mr-4 md:mr-6 bg-white text-black font-medium text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 md:px-4 md:py-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
          Book Now
        </span>
      </Link>
    </div>
  );
}
