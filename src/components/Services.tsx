import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "The TVO Experience",
    subtitle: "Full Interior & Exterior Detailing",
    price: "Price varies ・ 3 hr 30 min+",
    description: "Deep interior cleaning, heavy stain removal, foam hand wash, clay bar, gloss enhancement, and paint protection. Ideal for clients wanting a showroom-level finish.",
    featured: true
  },
  {
    title: "Interior Master",
    subtitle: "Interior Deep Clean",
    price: "Price varies ・ 3 hr+",
    description: "Seats & carpets shampooed, heavy stain treatment, plastics deep cleaned. Best for kid mess, spills, odors, or neglected interiors.",
    featured: false
  },
  {
    title: "Maintenance Elite",
    subtitle: "Interior & Exterior Maintenance",
    price: "Price varies ・ 2 hr 30 min",
    description: "Full interior vacuum, light stain removal, exterior hand wash, wheels & tires. Keeps your vehicle looking fresh between deep details.",
    featured: false
  },
  {
    title: "Quick Shine",
    subtitle: "Basic Exterior Wash",
    price: "Price varies ・ 1 hr 30 min+",
    description: "Foam wash, hand rinse, wheels & tires cleaned, tire shine, exterior windows. Quick refresh and entry-level maintenance.",
    featured: false
  },
  {
    title: "Paint Revive",
    subtitle: "Exterior Paint Enhancement",
    price: "Price varies ・ 2 hr+",
    description: "Hand wash, clay bar, gloss enhancement, and 3-month paint sealant. Brings back gloss, smooth paint, and protection.",
    featured: false
  },
  {
    title: "Ceramic Coating",
    subtitle: "3-Year Protection + Paint Correction",
    price: "Price varies ・ 6 hr 30 min+",
    description: "Professional-grade 3-year ceramic coating combined with a 1-step paint correction to restore gloss, depth, and clarity. Extreme gloss and slick finish.",
    featured: true
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-darker relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 md:gap-8">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-4 md:mb-6 block">Premium Services</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white font-light leading-none">
              Detailing <br />
              <span className="italic text-white/50">Menu</span>
            </h2>
          </div>
          <Link to="/services" className="text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-gold transition-colors flex items-center gap-4 group w-max">
            View Full Details
            <span className="w-8 md:w-12 h-px bg-white/30 group-hover:bg-gold transition-colors"></span>
          </Link>
        </div>

        <div className="flex flex-col">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-t border-white/10 py-8 md:py-14 flex flex-col md:flex-row gap-4 md:gap-12 hover:bg-white/[0.02] transition-colors duration-500"
            >
              <div className="md:w-1/12 text-white/20 font-serif text-2xl md:text-3xl lg:text-4xl font-light group-hover:text-gold transition-colors duration-500">
                0{index + 1}
              </div>
              
              <div className="md:w-4/12">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white tracking-wide mb-1 md:mb-2 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h3>
                <p className="text-gold text-[10px] md:text-xs uppercase tracking-[0.2em]">{service.subtitle}</p>
              </div>
              
              <div className="md:w-5/12">
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light mb-4 md:mb-0 pr-0 md:pr-8">
                  {service.description}
                </p>
              </div>

              <div className="md:w-2/12 flex flex-row md:flex-col items-center md:items-end justify-between mt-2 md:mt-0">
                <div className="text-xs md:text-sm font-light text-white/80 mb-0 md:mb-4">{service.price}</div>
                <Link to="/contact" className="text-[10px] uppercase tracking-[0.2em] text-gold hover:text-white transition-colors flex items-center gap-2">
                  Book <span className="hidden sm:inline">Service</span>
                  <span className="w-4 h-px bg-gold transition-all group-hover:w-8"></span>
                </Link>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/10 w-full"></div>
        </div>
      </div>
    </section>
  );
}
