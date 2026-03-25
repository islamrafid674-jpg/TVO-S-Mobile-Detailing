import { motion } from 'motion/react';
import { Award, ShieldCheck, Star } from 'lucide-react';
import FinalCTA from '../components/FinalCTA';

export default function AboutPage() {
  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 md:pt-48 pb-20 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(189,160,92,0.05)_0%,_transparent_50%)]"></div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12"
          >
            <div>
              <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Our Heritage</span>
              <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-light leading-none tracking-tighter">
                The <br />
                <span className="italic text-white/50">Story.</span>
              </h1>
            </div>
            <div className="md:w-1/3 pb-2 md:pb-4">
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-lg">
                Founded on a simple principle: your vehicle deserves the highest standard of care, delivered with ultimate convenience.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-20 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center"
          >
            <div className="relative group">
              <div className="absolute inset-0 border border-white/10 -translate-x-4 -translate-y-4 z-0 transition-transform duration-700 group-hover:-translate-x-6 group-hover:-translate-y-6"></div>
              <div className="relative z-10 overflow-hidden bg-darker">
                <img 
                  src="https://484c9b8ebb138226c595.cdn6.editmysite.com/uploads/b/484c9b8ebb138226c5952c18dd92af3bb29bf2517f6e1d72d051dae5505e7c2c/IMG_2996_1769613353.jpeg?width=2400&optimize=medium" 
                  alt="Detailing Professional" 
                  className="w-full aspect-[3/4] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-6 md:mb-8 leading-tight">
                Precision. Passion. <br />
                <span className="italic text-white/50">Perfection.</span>
              </h2>
              <div className="prose prose-invert prose-p:text-gray-400 prose-p:font-light prose-p:leading-relaxed prose-p:text-sm md:prose-p:text-lg mb-10 md:mb-12 max-w-none">
                <p>
                  We are not a volume-based car wash. We are automotive artisans dedicated to restoring, protecting, and elevating the aesthetics of luxury and everyday vehicles alike.
                </p>
                <p>
                  Every vehicle that comes into our care is treated as a unique canvas. We utilize only the finest professional-grade products, combined with meticulous techniques honed over years of experience, to deliver results that exceed expectations.
                </p>
              </div>
              
              <div className="flex flex-col gap-6 md:gap-8 mt-10 md:mt-16 border-t border-white/10 pt-10 md:pt-12">
                <div className="flex items-start gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-500">
                    <ShieldCheck className="text-white group-hover:text-gold transition-colors duration-500 md:w-5 md:h-5" size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl md:text-2xl mb-1 md:mb-2">Fully Licensed & Insured</h4>
                    <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">Your investment is protected while in our care, giving you complete peace of mind.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-500">
                    <Award className="text-white group-hover:text-gold transition-colors duration-500 md:w-5 md:h-5" size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl md:text-2xl mb-1 md:mb-2">Certified Installers</h4>
                    <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">Trained and certified in advanced ceramic coating applications and paint correction.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-500">
                    <Star className="text-white group-hover:text-gold transition-colors duration-500 md:w-5 md:h-5" size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl md:text-2xl mb-1 md:mb-2">5-Star Reputation</h4>
                    <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">Consistently rated 5 stars by our discerning clientele for our unwavering commitment to quality.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      <FinalCTA />
    </main>
  );
}
