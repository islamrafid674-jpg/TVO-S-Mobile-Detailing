import { motion } from 'motion/react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-darker relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Get In Touch</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-6 md:mb-8 leading-tight">
              Ready for a <br />
              <span className="italic text-gray-500">Transformation?</span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-10 md:mb-12 text-sm md:text-base">
              Fill out the form below to request a quote or book your next detailing session. We'll get back to you promptly.
            </p>

            <div className="space-y-6 mb-12">
              <a href="tel:+17025873143" className="flex items-center gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
                  <Phone size={18} className="md:w-5 md:h-5" />
                </div>
                <div>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 block mb-1">Call or Text</span>
                  <span className="text-white font-serif text-lg md:text-xl group-hover:text-gold transition-colors">+1 702-587-3143</span>
                </div>
              </a>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-gold">
                  <MapPin size={18} className="md:w-5 md:h-5" />
                </div>
                <div>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 block mb-1">Service Area</span>
                  <span className="text-white font-serif text-lg md:text-xl">Mobile Service (Your Location)</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black border border-white/5 p-6 sm:p-8 md:p-12 shadow-2xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors font-light" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Phone</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors font-light" placeholder="(555) 123-4567" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Vehicle Type</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors font-light" placeholder="e.g. SUV, Sedan, Truck" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Service Needed</label>
                  <select className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors font-light appearance-none">
                    <option value="" className="bg-black text-gray-500">Select a service...</option>
                    <option value="tvo" className="bg-black">TVO Experience</option>
                    <option value="interior" className="bg-black">Interior Master</option>
                    <option value="maintenance" className="bg-black">Maintenance Elite</option>
                    <option value="quick" className="bg-black">Quick Shine</option>
                    <option value="paint" className="bg-black">Paint Revive</option>
                    <option value="ceramic" className="bg-black">Ceramic Coating</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors font-light resize-none" placeholder="Any specific details about your vehicle?"></textarea>
              </div>

              <button type="submit" className="w-full bg-gold text-black py-4 text-sm font-semibold uppercase tracking-widest hover:bg-white transition-all duration-300 glow-gold mt-8">
                Submit Request
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
