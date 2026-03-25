import { motion, useScroll, useTransform } from 'motion/react';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import FinalCTA from '../components/FinalCTA';

const detailedServices = [
  {
    id: "tvo",
    title: "The TVO Experience",
    subtitle: "Full Interior & Exterior Detailing",
    time: "3 hr 30 min+",
    desc: "Service includes: Deep interior cleaning (seats, carpets, mats)\nHeavy stain removal & odor neutralizing\nFoam hand exterior wash + wheel detail\nClay bar paint decontamination\nGloss enhancement & paint protection\nWindows inside/out",
    bestFor: "Complete refresh + long‑lasting protection with professional‑grade products. 📍 Ideal for clients wanting a showroom‑level finish.",
    options: [
      { name: "Sedan/Coupe", price: "$225.00", time: "3 hr 30 min" },
      { name: "Truck", price: "$255.00", time: "4 hr" },
      { name: "SUV / VAN / 3-Row", price: "$285.00", time: "4 hr" }
    ],
    image: "https://cdn.cobone.com/cdn-cgi/image/width=800,height=500,fit=cover,quality=100,sharpen=1,format=webp/https://cdn.cobone.com/deals/ksa/protection7/51506/pro7_big.jpg?v=33"
  },
  {
    id: "interior",
    title: "Interior Master",
    subtitle: "Interior Deep Clean",
    time: "3 hr+",
    desc: "Includes: Seats & carpets shampooed\nHeavy stain treatment\nPlastics, doors, vents deep cleaned\nTrash removal\nInterior windows",
    bestFor: "Kid mess, spills, odors, or neglected interiors",
    options: [
      { name: "Sedan/Coupe", price: "$170.00", time: "3 hr" },
      { name: "Truck", price: "$200.00", time: "3 hr" },
      { name: "Suv / Van / 3-Row", price: "$240.00", time: "3 hr 30 min" }
    ],
    image: "https://www.glosszilla.com/wp-content/uploads/2024/10/Car-Interior-Cleaning-in-Pune.jpg"
  },
  {
    id: "maintenance",
    title: "Maintenance Elite",
    subtitle: "Interior & Exterior Maintenance Detail",
    time: "2 hr 30 min",
    desc: "Includes: Full interior vacuum & wipe-down\nLight stain removal, mats cleaned\nVents dusted, interior windows\nExterior hand wash & foam bath\nWheels & tires cleaned, tire shine\nExterior windows cleaned",
    bestFor: "Regular upkeep — keeps your vehicle looking fresh between deep details",
    options: [
      { name: "Sedan/Coupe", price: "$95.00", time: "2 hr 30 min" },
      { name: "Truck", price: "$120.00", time: "2 hr 30 min" },
      { name: "Suv / Van / 3-row", price: "$140.00", time: "2 hr 30 min" }
    ],
    image: "https://noosaselitecarspa.com.au/wp-content/uploads/Noosas-Elite-Car-Spa-Noosaville-Maintenance-Detailing.jpg"
  },
  {
    id: "quick",
    title: "Quick Shine",
    subtitle: "Basic Exterior Wash",
    time: "1 hr 30 min+",
    desc: "Includes: Foam wash + hand rinse\nWheels & tires cleaned\nTire shine\nExterior windows & interior cleaned",
    bestFor: "Quick refresh / entry-level maintenance",
    options: [
      { name: "Sedan/Coupe", price: "$55.00", time: "1 hr 30 min" },
      { name: "Truck", price: "$65.00", time: "1 hr 30 min" },
      { name: "Suv/Van", price: "$75.00", time: "1 hr 45 min" }
    ],
    image: "https://vulpixdetailing.co.uk/wp-content/uploads/2024/12/wash-image.jpg"
  },
  {
    id: "paint",
    title: "Paint Revive",
    subtitle: "Exterior Paint Enhancement",
    time: "2 hr+",
    desc: "Includes: Hand wash + clay bar\nGloss enhancement\n3-month paint sealant\nExterior windows",
    bestFor: "Bringing back gloss, smooth paint, and protection",
    options: [
      { name: "Regular", price: "$120.00", time: "2 hr" },
      { name: "Truck", price: "$145.00", time: "2 hr" },
      { name: "Suv/Van", price: "$170.00", time: "2 hr 15 min" }
    ],
    image: "https://cdn.prod.website-files.com/61feb9b8bd9957a04f8c3932/67522fd42a66fb8b50f126db_672e550067484e72a954a002_Paint%252520Correction%252520%252528Before%252520%252526%252520After%252529.jpeg"
  },
  {
    id: "ceramic",
    title: "Ceramic Coating",
    subtitle: "3-Year Protection + Paint Correction",
    time: "6 hr 30 min+",
    desc: "Protect your vehicle with a professional-grade 3-year ceramic coating combined with a 1-step paint correction to restore gloss, depth, and clarity. This package is designed to enhance your vehicle’s appearance while adding long-term protection against UV damage, oxidation, road grime, and environmental contaminants.\n\nService Includes:\n• Deep contact wash\n• Full chemical and clay bar decontamination\n• 1-step machine paint correction to remove light swirls and enhance gloss\n• Application of a professional 3-year ceramic coating to all painted surfaces\n• Final inspection and coating cure process\n\nBenefits:\n• Extreme gloss and slick finish\n• Long-lasting hydrophobic protection\n• Easier maintenance and washing\n• Enhanced resistance to fading, staining, and chemical damage",
    bestFor: "Ultimate long-term protection and showroom gloss.",
    options: [
      { name: "Sedan", price: "$750.00", time: "6 hr 30 min" },
      { name: "Small Suv", price: "$850.00", time: "6 hr 30 min" },
      { name: "Truck/Large SUV/Van", price: "$950.00", time: "7 hr" }
    ],
    image: "https://liontyres.uk/wp-content/uploads/2025/06/3-4.webp"
  }
];

const ServiceSection: React.FC<{ service: typeof detailedServices[0], index: number }> = ({ service, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center py-20 md:py-32 border-b border-white/5 last:border-0">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className={`flex flex-col lg:flex-row gap-12 lg:gap-32 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Image Side - Sticky on Desktop */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-[40vh] sm:h-[50vh] lg:h-[80vh] overflow-hidden relative group">
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" 
                referrerPolicy="no-referrer" 
              />
            </motion.div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-1000"></div>
            <div className="absolute top-4 left-4 md:top-8 md:left-8 text-white/20 font-serif text-6xl sm:text-8xl md:text-[12rem] font-light leading-none select-none pointer-events-none mix-blend-overlay">
              0{index + 1}
            </div>
          </div>
          
          {/* Content Side */}
          <div className="w-full lg:w-1/2 pt-8 lg:pt-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-8 md:mb-12">
                <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-medium mb-4 md:mb-6 block">{service.subtitle}</span>
                <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white tracking-wide leading-tight mb-6 md:mb-8">{service.title}</h2>
                <div className="flex items-center gap-4 text-[10px] md:text-xs font-light text-white/60 tracking-widest uppercase border-b border-white/10 pb-6 md:pb-8">
                  <span>Price varies</span>
                  <span className="w-1 h-1 rounded-full bg-gold"></span>
                  <span>{service.time}</span>
                </div>
              </div>
              
              <div className="prose prose-invert prose-p:text-gray-400 prose-p:font-light prose-p:leading-relaxed prose-p:text-sm md:prose-p:text-lg mb-10 md:mb-16 max-w-none">
                {service.desc.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4 md:mb-6 last:mb-0">{paragraph}</p>
                ))}
              </div>
              
              <div className="mb-10 md:mb-16 p-6 md:p-8 bg-white/[0.02] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gold transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500"></div>
                <span className="text-gold font-medium text-[10px] uppercase tracking-[0.3em] block mb-3 md:mb-4">Best For</span>
                <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed">{service.bestFor}</p>
              </div>
              
              <div className="mb-10 md:mb-16">
                <span className="text-white font-serif text-2xl md:text-3xl block mb-6 md:mb-8">Pricing Options</span>
                <ul className="space-y-0">
                  {service.options.map((opt, i) => (
                    <li key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-gray-400 font-light text-sm border-b border-white/5 py-4 md:py-6 group hover:bg-white/[0.02] transition-colors px-4 -mx-4">
                      <span className="tracking-wide text-white group-hover:text-gold transition-colors mb-2 sm:mb-0 text-sm md:text-base">{opt.name}</span>
                      <div className="flex items-center gap-4 md:gap-6">
                        <span className="text-gray-500 text-[10px] md:text-xs tracking-widest uppercase">{opt.time}</span>
                        <span className="text-white font-medium tracking-wider text-lg md:text-xl">{opt.price}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link to="/contact" className="group relative inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 text-[10px] font-semibold uppercase tracking-[0.3em] overflow-hidden bg-white text-black transition-all duration-500 hover:bg-gold hover:text-black w-full sm:w-auto">
                <span className="relative z-10 transition-colors duration-500">Book This Service</span>
              </Link>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default function ServicesPage() {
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
              <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Detailing Menu</span>
              <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-light leading-none tracking-tighter">
                Our <br />
                <span className="italic text-white/50">Services.</span>
              </h1>
            </div>
            <div className="md:w-1/3 pb-2 md:pb-4">
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-lg">
                Comprehensive detailing packages tailored to meet the highest standards of automotive care. We utilize professional-grade products and proven techniques.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="pb-32">
        {detailedServices.map((service, index) => (
          <ServiceSection key={service.id} service={service} index={index} />
        ))}
      </section>
      
      <FinalCTA />
    </main>
  );
}
