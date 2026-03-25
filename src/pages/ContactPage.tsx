import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, AlertTriangle } from 'lucide-react';

export default function ContactPage() {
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
              <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Inquiries</span>
              <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-light leading-none tracking-tighter">
                Get In <br />
                <span className="italic text-white/50">Touch.</span>
              </h1>
            </div>
            <div className="md:w-1/3 pb-2 md:pb-4">
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-lg">
                We are ready to elevate your vehicle's appearance. Contact us today to schedule your premium detailing service.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="pb-12 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Phone size={24} strokeWidth={1} />, title: "Call Us", desc: "+1 702-587-3143", link: "tel:+17025873143" },
              { icon: <Mail size={24} strokeWidth={1} />, title: "Email Us", desc: "tvo.businesslv@gmail.com", link: "mailto:tvo.businesslv@gmail.com" },
              { icon: <MapPin size={24} strokeWidth={1} />, title: "Service Area", desc: "Mobile Service (We come to you)", link: "#" },
              { icon: <Clock size={24} strokeWidth={1} />, title: "Business Hours", desc: "Open Daily: 7:00 AM – 8:00 PM", link: "#" }
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 md:p-10 text-center group hover:bg-white/[0.04] transition-colors duration-500 flex flex-col items-center"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:border-gold transition-colors duration-500 mb-6 md:mb-8">
                  {item.icon}
                </div>
                <h4 className="text-white font-serif text-xl md:text-2xl mb-2 md:mb-3">{item.title}</h4>
                <p className="text-gray-400 text-xs md:text-sm font-light tracking-wide">{item.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="pb-12 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-center">
          <a href="tel:+17025873143" className="inline-flex items-center gap-3 md:gap-4 border border-red-900/50 bg-red-950/20 text-red-500 px-6 sm:px-10 py-4 sm:py-5 uppercase tracking-[0.1em] md:tracking-[0.2em] text-[10px] md:text-xs font-semibold hover:bg-red-900/40 transition-colors group text-center">
            <AlertTriangle size={16} className="group-hover:animate-pulse shrink-0 md:w-[18px] md:h-[18px]" />
            <span>Emergency Spill / Stain Removal</span>
          </a>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="pb-20 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            
            {/* Contact Form */}
            <div className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 md:p-16 w-full">
              <div className="mb-8 md:mb-12">
                <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-medium mb-3 md:mb-4 block">Request a Quote</span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white">Book Your Service</h2>
              </div>
              
              <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="relative">
                    <input type="text" id="name" className="peer w-full bg-transparent border-b border-white/20 py-2 md:py-3 text-white focus:outline-none focus:border-gold transition-colors font-light placeholder-transparent" placeholder="Name" />
                    <label htmlFor="name" className="absolute left-0 -top-3.5 text-[10px] md:text-xs uppercase tracking-widest text-gray-500 transition-all peer-placeholder-shown:text-xs md:peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 md:peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] md:peer-focus:text-xs peer-focus:text-gold">Name</label>
                  </div>
                  <div className="relative">
                    <input type="tel" id="phone" className="peer w-full bg-transparent border-b border-white/20 py-2 md:py-3 text-white focus:outline-none focus:border-gold transition-colors font-light placeholder-transparent" placeholder="Phone" />
                    <label htmlFor="phone" className="absolute left-0 -top-3.5 text-[10px] md:text-xs uppercase tracking-widest text-gray-500 transition-all peer-placeholder-shown:text-xs md:peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 md:peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] md:peer-focus:text-xs peer-focus:text-gold">Phone</label>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="relative">
                    <input type="text" id="vehicle" className="peer w-full bg-transparent border-b border-white/20 py-2 md:py-3 text-white focus:outline-none focus:border-gold transition-colors font-light placeholder-transparent" placeholder="Vehicle Type" />
                    <label htmlFor="vehicle" className="absolute left-0 -top-3.5 text-[10px] md:text-xs uppercase tracking-widest text-gray-500 transition-all peer-placeholder-shown:text-xs md:peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 md:peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] md:peer-focus:text-xs peer-focus:text-gold">Vehicle Type</label>
                  </div>
                  <div className="relative">
                    <select id="service" className="w-full bg-transparent border-b border-white/20 py-2 md:py-3 text-white focus:outline-none focus:border-gold transition-colors font-light appearance-none text-sm md:text-base">
                      <option value="" className="bg-black text-gray-500">Select a service...</option>
                      <option value="tvo" className="bg-black">TVO Experience</option>
                      <option value="interior" className="bg-black">Interior Master</option>
                      <option value="maintenance" className="bg-black">Maintenance Elite</option>
                      <option value="quick" className="bg-black">Quick Shine</option>
                      <option value="paint" className="bg-black">Paint Revive</option>
                      <option value="ceramic" className="bg-black">Ceramic Coating</option>
                    </select>
                    <label htmlFor="service" className="absolute left-0 -top-3.5 text-[10px] md:text-xs uppercase tracking-widest text-gray-500">Service Needed</label>
                  </div>
                </div>

                <div className="relative mt-6 md:mt-8">
                  <textarea id="message" rows={4} className="peer w-full bg-transparent border-b border-white/20 py-2 md:py-3 text-white focus:outline-none focus:border-gold transition-colors font-light resize-none placeholder-transparent" placeholder="Message"></textarea>
                  <label htmlFor="message" className="absolute left-0 -top-3.5 text-[10px] md:text-xs uppercase tracking-widest text-gray-500 transition-all peer-placeholder-shown:text-xs md:peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 md:peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] md:peer-focus:text-xs peer-focus:text-gold">Message</label>
                </div>

                <button type="submit" className="w-full bg-white text-black py-4 md:py-5 text-[10px] font-semibold uppercase tracking-[0.3em] hover:bg-gold transition-all duration-500 mt-8 md:mt-12">
                  Submit Request
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="h-full min-h-[400px] md:min-h-[600px] w-full bg-darker border border-white/5 relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Location" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale-[80%] group-hover:grayscale-[20%] transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8 text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-black/50 backdrop-blur-md border border-gold/30 rounded-full flex items-center justify-center text-gold mb-4 md:mb-6 relative">
                  <div className="absolute inset-0 rounded-full border border-gold/50 animate-ping"></div>
                  <MapPin size={24} className="md:w-8 md:h-8" strokeWidth={1} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-2 md:mb-4">Mobile Service Area</h3>
                <p className="text-gray-300 font-light text-sm md:text-lg">We bring the detailing studio to your driveway or office.</p>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </main>
  );
}
