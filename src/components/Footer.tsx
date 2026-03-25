import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black pt-16 md:pt-24 pb-8 md:pb-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-12 mb-16 md:mb-24">
          
          <div className="md:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="block mb-6 group">
              <img 
                src="https://i.imgur.com/mhl9dwA.png" 
                alt="TVO's Detailing Logo" 
                className="h-24 sm:h-32 md:h-48 object-contain transition-transform duration-500 group-hover:scale-105" 
              />
            </Link>
            <p className="text-gray-500 text-sm font-light max-w-sm leading-relaxed">
              Premium mobile auto detailing, paint correction, and ceramic coating. We bring the showroom to your driveway.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-medium mb-4 md:mb-6 block">Contact</span>
            <div className="flex flex-col gap-3 md:gap-4">
              <a href="tel:+17025873143" className="text-gray-400 hover:text-white transition-colors text-sm font-light tracking-wide">+1 702-587-3143</a>
              <a href="mailto:tvo.businesslv@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm font-light tracking-wide">tvo.businesslv@gmail.com</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-medium mb-4 md:mb-6 block">Social</span>
            <div className="flex items-center gap-6">
              <a href="https://www.instagram.com/tvo.detailing/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors"><Instagram size={18} strokeWidth={1.5} /></a>
              <a href="https://web.facebook.com/tvo.s.detailing/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors"><Facebook size={18} strokeWidth={1.5} /></a>
              <a href="https://www.tiktok.com/@tvo.details?_t=zt-8vdynrbn08m&_r=1" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-xs font-light tracking-wider">
            &copy; {new Date().getFullYear()} TVO'S MOBILE DETAILING. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
