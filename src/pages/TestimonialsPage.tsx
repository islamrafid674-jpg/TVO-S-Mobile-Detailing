import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import FinalCTA from '../components/FinalCTA';

const testimonials = [
  {
    name: "Amanda Livengood",
    vehicle: "Valued Client",
    text: "TVO did an amazing job on my car! The service was top-tier from start to finish — professional, on time, and super detail-oriented. My car looked brand new inside and out, and they even went the extra mile with a few touches I didn’t expect.",
    rating: 5
  },
  {
    name: "Erick Reyes",
    vehicle: "Valued Client",
    text: "I brought my car in for an exterior wash, and he did an amazing job. The paint looks spotless and glossy, the wheels and tires are cleaned perfectly, and all the little details were taken care of. Quick, professional, and high-quality.",
    rating: 5
  },
  {
    name: "Hasaan Henderson",
    vehicle: "Corvette",
    text: "Great communication and very patient with my all over the place schedule. Took his time and made sure i left happy with the job even though i put him on a super time crunch for a car show. For sure one of the best in vegas and will leave you happy.",
    rating: 5
  },
  {
    name: "Jayda Allianic",
    vehicle: "Valued Client",
    text: "Absolutely incredible service! My car looks and smells brand new! Ty went above and beyond my expectations. Super professional and friendly! Could not be happier",
    rating: 5
  },
  {
    name: "Ernie Castillo",
    vehicle: "Infiniti Q50",
    text: "Always leave my car spotless and has great prices! He’ll 100% go above and beyond to make sure your car is looking/smelling like it’s straight off the lot 5stars. My go to detailer always 🔥",
    rating: 5
  },
  {
    name: "Adam Bisiaux",
    vehicle: "Valued Client",
    text: "I had an excellent experience getting my car detailed. The quality of work was outstanding-every surface was spotless, the interior looked showroom ready. Professional, Punctual and clearly passionate about the craft.",
    rating: 5
  },
  {
    name: "Christopher Cantley",
    vehicle: "SRT Challenger",
    text: "Great detail done by my guy he gave my SRT challenger the full TVO experience and left her looking brand new on the inside and glossy on the outside i definitely recommend going to my guy and getting the TVO experience 🫡",
    rating: 5
  },
  {
    name: "max hess",
    vehicle: "Valued Client",
    text: "Showed up a touch late, man had some service car troubles understandable. I was on a time crunch he got most of it done! He offered to come back for sure to polish anything off! Overall solid work! Still smells new like 2 weeks later",
    rating: 5
  },
  {
    name: "Fernanda Miranda",
    vehicle: "Valued Client",
    text: "I had a great experience getting my car fixed here. I really appreciated how friendly and helpful they were throughout the whole process. I would definitely recommend!",
    rating: 5
  },
  {
    name: "Jacob Morgan",
    vehicle: "Valued Client",
    text: "His work was amazing, after he cleaned the inside felt like having a brand new car all over again. I will most definitely return as a happy customer.",
    rating: 5
  },
  {
    name: "Angie Amezcua",
    vehicle: "Valued Client",
    text: "great detail, my car needed it pretty bad. TVO’s detailing did the job🙏",
    rating: 5
  },
  {
    name: "Abraham M",
    vehicle: "Valued Client",
    text: "I recently had TVO’S Detailing come out to clean and detail my car, and the experience was great from start to finish. He pulled up on time, was professional, and handled everything himself with real care. My car came out way cleaner than I expected.",
    rating: 5
  },
  {
    name: "SKYNTROLOGY",
    vehicle: "Valued Client",
    text: "Outstanding detailing experience. The attention to detail was impressive, the customer service was excellent, and my vehicle has never looked cleaner. Highly recommend TVO’s services to anyone looking for quality and consistency.",
    rating: 5
  },
  {
    name: "Oscar Zamorano",
    vehicle: "Valued Client",
    text: "Best Detailer in Vegas, left both of my cars show room ready! I definitely recommend his services for anyone looking for the best!",
    rating: 5
  },
  {
    name: "cali oli",
    vehicle: "Valued Client",
    text: "Tvos has serviced my car 3 times now. I will not be going to any other detailer !! I have been to a few others out here in Vegas, no others compared. My car looked cleaner here than it did off the lot . Kudos to tvos I’d definitely recommend",
    rating: 5
  },
  {
    name: "BabyGirlKyarah",
    vehicle: "SUV",
    text: "Dropped my car off, very quick turn around time. I have a SUV. The last few months I been so busy I stopped cleaning my car. When I picked my baby up. She was new again. I loved it. I’ll be coming back and telling my friends and family to come.",
    rating: 5
  },
  {
    name: "Robert Kunz",
    vehicle: "Valued Client",
    text: "Found them on TikTok and came out to my house one man show did it all an amazing absolute job highly recommend",
    rating: 5
  },
  {
    name: "Mike McDaniel",
    vehicle: "Truck",
    text: "Ty did an outstanding job on my truck. I will definitely be using them again.",
    rating: 5
  },
  {
    name: "Amine Ashraf",
    vehicle: "Mercedes",
    text: "Great work and got every inch of the car like I requested",
    rating: 5
  },
  {
    name: "Inri Balvaneda",
    vehicle: "Valued Client",
    text: "Best of the best Detailer in Las Vegas ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️ great attention to detail!!!",
    rating: 5
  },
  {
    name: "Kurt Arend",
    vehicle: "Valued Client",
    text: "did a fantastic job. got me in same day, did the job better then expected, and was a great value. Will be back.",
    rating: 5
  },
  {
    name: "Rysheek Wilson",
    vehicle: "Valued Client",
    text: "Detailed both of my cars, very professional and great work! Will be a returning customer",
    rating: 5
  },
  {
    name: "saijwan coleman",
    vehicle: "Valued Client",
    text: "ty did an excellent job on both of my cars I will be telling all my family & friends about TVO'S!!",
    rating: 5
  },
  {
    name: "sluggerdan05",
    vehicle: "Valued Client",
    text: "Great job of detailing the whip, gets your car looking great💯 and the feel of having your car clean is refreshing",
    rating: 5
  },
  {
    name: "Ray Walden",
    vehicle: "Valued Client",
    text: "Ty cool guy he get you in and out he do an excellent job make sure you leave him a review if you like the work !!",
    rating: 5
  },
  {
    name: "Chris Aguilar",
    vehicle: "Valued Client",
    text: "Fire detail service. Quality service. Tyi is a respectful person",
    rating: 5
  },
  {
    name: "Tyrone Oliver",
    vehicle: "Valued Client",
    text: "This guys awesome sauce🤪😍!!!!!!",
    rating: 5
  },
  {
    name: "AZ 13",
    vehicle: "Valued Client",
    text: "The convenience of this service is unbeatable. Not having to waste time driving to a car wash and waiting is huge. Ty showed up right on time at my work, worked efficiently, and left my car spotless. Friendly, professional service. I’ll definitely be setting up a recurring schedule!",
    rating: 5
  },
  {
    name: "Ken Austria",
    vehicle: "Valued Client",
    text: "Great service! He was able to squeeze me in and did a spectacular job. You can’t find a better deal anywhere. My car looks brand new! 100% recommend.",
    rating: 5
  },
  {
    name: "Lena Green",
    vehicle: "Valued Client",
    text: "amazing detail, left my car shiny for days! made my car look and feel brand new . Thankyou !!",
    rating: 5
  },
  {
    name: "Gaby Mars",
    vehicle: "Truck",
    text: "Excellent attention and service 👍 My truck is like new again 🥰👍 Thank you!!!",
    rating: 5
  },
  {
    name: "Arturo Plasencia",
    vehicle: "Valued Client",
    text: "Fantastic",
    rating: 5
  }
];

export default function TestimonialsPage() {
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
              <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Client Feedback</span>
              <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-light leading-none tracking-tighter">
                The <br />
                <span className="italic text-white/50">Reviews.</span>
              </h1>
            </div>
            <div className="md:w-1/3 pb-2 md:pb-4">
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-lg">
                Hear what our discerning clients have to say about the TVO'S experience. We let our results and our clients speak for us.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="pb-20 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-12">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 md:p-10 relative group hover:bg-white/[0.04] transition-colors duration-500 flex flex-col h-full"
              >
                <Quote className="text-gold/20 absolute top-6 right-6 md:top-8 md:right-8 transition-transform duration-700 group-hover:scale-110 group-hover:text-gold/40 w-12 h-12 md:w-16 md:h-16" strokeWidth={1} />
                
                <div className="flex gap-1 mb-6 md:mb-8">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                
                <p className="text-gray-300 font-light leading-relaxed mb-8 md:mb-12 text-base md:text-lg italic relative z-10 flex-grow">
                  "{testimonial.text}"
                </p>
                
                <div className="border-t border-white/10 pt-6 md:pt-8 mt-auto flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-serif text-lg md:text-xl tracking-wide">{testimonial.name}</h4>
                    <p className="text-gold text-[10px] uppercase tracking-[0.2em] mt-2">{testimonial.vehicle}</p>
                  </div>
                  <div className="w-12 h-1 bg-gold/20 group-hover:bg-gold transition-colors duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <FinalCTA />
    </main>
  );
}
