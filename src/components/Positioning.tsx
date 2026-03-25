import { motion } from 'motion/react';

export default function Positioning() {
  return (
    <section className="py-20 md:py-32 lg:py-48 bg-black relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 md:gap-16 lg:gap-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2"
          >
            <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">The Standard</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-[6rem] text-white leading-[0.9] tracking-tighter font-light">
              Not Your <br />
              <span className="italic text-white/40 tracking-normal pr-4">Average</span> <br />
              Detailer.
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 pt-4 md:pt-8 lg:pt-24"
          >
            <div className="w-12 h-px bg-gold mb-6 md:mb-10"></div>
            <p className="text-lg sm:text-xl md:text-3xl text-white/80 font-light leading-relaxed mb-6 md:mb-8 font-serif">
              We don't just clean cars — we <span className="text-gold italic">restore, protect, and elevate</span> them.
            </p>
            <p className="text-xs sm:text-sm md:text-base text-gray-500 font-light leading-loose max-w-lg">
              Every detail is handled with absolute precision, utilizing professional-grade products and proven techniques to deliver a finish that commands attention. We bring the showroom directly to your driveway.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
