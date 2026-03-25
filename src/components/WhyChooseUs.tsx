import { motion } from 'motion/react';
import { MapPin, ShieldCheck, Sparkles, Award, ThumbsUp } from 'lucide-react';

const reasons = [
  {
    icon: <MapPin size={24} strokeWidth={1} />,
    title: "Mobile Convenience",
    desc: "We come to you. Home or office, saving you time without compromising quality."
  },
  {
    icon: <Sparkles size={24} strokeWidth={1} />,
    title: "Premium Products",
    desc: "Only the highest grade chemicals, ceramics, and tools are utilized on your vehicle."
  },
  {
    icon: <ShieldCheck size={24} strokeWidth={1} />,
    title: "Detail-Oriented",
    desc: "A meticulous, multi-stage process ensuring absolutely no spot is missed."
  },
  {
    icon: <Award size={24} strokeWidth={1} />,
    title: "High-End Results",
    desc: "A flawless showroom finish designed to protect and enhance your investment."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-32 bg-black relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-32">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-5/12"
          >
            <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Why Choose TVO'S</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white mb-8 md:mb-12 leading-[0.9] font-light">
              Excellence in <br />
              <span className="italic text-white/50">Every Detail.</span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-10 md:mb-16 text-base md:text-lg">
              We understand that your vehicle is an investment. That's why we bring the highest standard of auto detailing directly to your location, combining convenience with uncompromising quality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-10 md:gap-y-16">
              {reasons.map((reason, i) => (
                <div key={i} className="group">
                  <div className="text-gold mb-4 md:mb-6 transform transition-transform duration-500 group-hover:-translate-y-2">
                    {reason.icon}
                  </div>
                  <h4 className="text-white font-serif text-xl md:text-2xl mb-2 md:mb-4 tracking-wide">{reason.title}</h4>
                  <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">{reason.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-7/12 relative h-[600px] lg:h-auto min-h-[800px] hidden md:block"
          >
            <div className="absolute inset-0 bg-darker overflow-hidden">
              <img 
                src="https://484c9b8ebb138226c595.cdn6.editmysite.com/uploads/b/484c9b8ebb138226c5952c18dd92af3bb29bf2517f6e1d72d051dae5505e7c2c/IMG_2996_1769613353.jpeg?width=2400&optimize=medium" 
                alt="Detailing Process" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 grayscale-[50%] hover:grayscale-0 transition-all duration-[2s] hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
            </div>
            
            {/* Editorial Badge */}
            <div className="absolute -left-12 bottom-24 z-20 bg-black border border-white/10 p-12 backdrop-blur-md max-w-sm">
              <div className="w-8 h-[1px] bg-gold mb-8"></div>
              <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-medium mb-4 block">Business Hours</span>
              <h3 className="font-serif text-4xl text-white mb-2 font-light">Open Daily</h3>
              <p className="text-gray-400 font-light tracking-widest text-sm uppercase">7:00 AM – 8:00 PM</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
