import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const galleryImages = [
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/624885998_1820204375354076_6612741711831197104_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=MzgyMzE2ODY5NDY0MjcwOTUyNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgzMzYuc2RyLkMzIn0%3D&_nc_ohc=xry2h16-ZEgQ7kNvwFW1c4Q&_nc_oc=AdrfgqTRK8YlIvkiEakmUwXBEZdk_BZaST_pJRv05MaS0HESsV_R4zofmDWOB4j6Ut8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfyjfQF0wXGw0dtDaG6cn9kwpIImK_0fRPV2hiMGbzal3A&oe=69C9E19E",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/515015302_17856320460461585_570508006236417387_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=MzY3MDg4ODQ0NjUwMDMwMzI3OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNjR4OTA4LnNkci5DMyJ9&_nc_ohc=IWQILcKs_hIQ7kNvwHV-sVx&_nc_oc=AdoZs-RRPPeaAlpOPZpbIMxS6DfAsUgbuphCM2irn9k-pR8k_RtviEl7UlEBYBneeIE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_Afz3PpN5iiQw7Klig2WQztJuGkNU2GdU_tnKgdYplAtsCg&oe=69C9E4B3",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/653987099_17886481047461585_3004444156694386721_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzg1NjYyNTk4MjU0MzcwOTI1MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMS5zZHIuQzMifQ%3D%3D&_nc_ohc=I-flWY9YDksQ7kNvwErO0L4&_nc_oc=AdoR_bcMVA8b9-dWkyo9bow5gKCEfA4utRXZpfM1NaQZW3cW8-LM5HS30XKKD1KUquY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfzH5y9xyrI2juldga7NNQXvjbxsoN1WJCuLjTeliq9fmQ&oe=69C9CD99",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/658832210_17887141659461585_2744767338929383773_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzg1OTQ4MDI5OTE4NDQyNjU1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxOS5zZHIuQzMifQ%3D%3D&_nc_ohc=uZopIeglf5QQ7kNvwFe-oJp&_nc_oc=AdrheJ7p-Li68x4q_oN084xmCFbbtPjMPEmDA8tqnULphzZeQMYSInz5UPAf3F3m17Q&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfzVTg_X9sEDSQObs5M8MWGdX1LwzZug6b-w4xj7wsVkWw&oe=69C9DB02"
];

export default function Showcase() {
  return (
    <section id="showcase" className="py-20 md:py-32 bg-darker relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-4 md:mb-6 block">Portfolio</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white font-light leading-none">
              Our <br />
              <span className="italic text-white/50">Gallery</span>
            </h2>
          </div>
          <div className="md:w-1/3 flex justify-start md:justify-end pb-2">
            <Link to="/gallery" className="text-gold text-[10px] md:text-xs uppercase tracking-[0.2em] hover:text-white transition-colors border-b border-gold/30 hover:border-white pb-1">
              View Full Gallery
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] overflow-hidden group"
            >
              <img 
                src={img} 
                alt={`Gallery Image ${i + 1}`} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
