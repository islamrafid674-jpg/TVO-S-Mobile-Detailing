import { motion } from 'motion/react';
import FinalCTA from '../components/FinalCTA';

const galleryImages = [
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/624885998_1820204375354076_6612741711831197104_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=MzgyMzE2ODY5NDY0MjcwOTUyNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgzMzYuc2RyLkMzIn0%3D&_nc_ohc=xry2h16-ZEgQ7kNvwFW1c4Q&_nc_oc=AdrfgqTRK8YlIvkiEakmUwXBEZdk_BZaST_pJRv05MaS0HESsV_R4zofmDWOB4j6Ut8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfyjfQF0wXGw0dtDaG6cn9kwpIImK_0fRPV2hiMGbzal3A&oe=69C9E19E",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/515015302_17856320460461585_570508006236417387_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=MzY3MDg4ODQ0NjUwMDMwMzI3OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNjR4OTA4LnNkci5DMyJ9&_nc_ohc=IWQILcKs_hIQ7kNvwHV-sVx&_nc_oc=AdoZs-RRPPeaAlpOPZpbIMxS6DfAsUgbuphCM2irn9k-pR8k_RtviEl7UlEBYBneeIE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_Afz3PpN5iiQw7Klig2WQztJuGkNU2GdU_tnKgdYplAtsCg&oe=69C9E4B3",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/653987099_17886481047461585_3004444156694386721_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzg1NjYyNTk4MjU0MzcwOTI1MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMS5zZHIuQzMifQ%3D%3D&_nc_ohc=I-flWY9YDksQ7kNvwErO0L4&_nc_oc=AdoR_bcMVA8b9-dWkyo9bow5gKCEfA4utRXZpfM1NaQZW3cW8-LM5HS30XKKD1KUquY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfzH5y9xyrI2juldga7NNQXvjbxsoN1WJCuLjTeliq9fmQ&oe=69C9CD99",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/658832210_17887141659461585_2744767338929383773_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzg1OTQ4MDI5OTE4NDQyNjU1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxOS5zZHIuQzMifQ%3D%3D&_nc_ohc=uZopIeglf5QQ7kNvwFe-oJp&_nc_oc=AdrheJ7p-Li68x4q_oN084xmCFbbtPjMPEmDA8tqnULphzZeQMYSInz5UPAf3F3m17Q&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfzVTg_X9sEDSQObs5M8MWGdX1LwzZug6b-w4xj7wsVkWw&oe=69C9DB02",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/651050662_17885616831461585_6248695006165300587_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzg1MjM1MTIyODE2MDg1OTYzMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=xNa1i3tog8IQ7kNvwGhu6I4&_nc_oc=Adrp2fww7V5fy0ybOt2iYEvLzYl-cLqZLWLkvt295KiM1zjfoOjDPrjOCthiL62k9xw&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfwwaMu5gdg5jp4-0oThxZjdQWvq1wTPosL0JGKSI0bHVw&oe=69C9D192",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/652819087_17885876538461585_8508212306218469329_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mzg1MzY5ODU2ODIzNDgxNTgyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxOS5zZHIuQzMifQ%3D%3D&_nc_ohc=J-4AYXc2C7oQ7kNvwGoCnAf&_nc_oc=AdoG75xIjbaaawcc2XAxAavKmRzqFEPSw_utTcHZi-9de0KEmFn3N_HDxgQim0ME2OQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfySBydr6Au8VOWW3Lc05IqFAQH69EEAuJiN9zwX9WCX_w&oe=69C9B81F",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/642378395_17883860775461585_19854996986261375_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=Mzg0MzczMjE1MTEwODQ4NDAwMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=eG8IujLaXJkQ7kNvwH3l6ze&_nc_oc=AdrACOy8Ge9okvMFPdrfh5tBjQV2-IprTQFcwGRyZW_cqioBQm-ANc9jJYHhgBhqL0M&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfwwGz8RJaWfgxbTwjeHkM-B9ogbg2t_s8BVVzVmVad1jA&oe=69C9DDAC",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/642364867_17883703200461585_3714882555598983711_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzg0MjkzODgxOTUxMTkxMTg3Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=_Koe_YVI_90Q7kNvwEnoFWf&_nc_oc=AdqrRRCG3Bmn409mhVvMIDVy5UCazZbcg3A6obkIbt1R0TkGjjNFQGfDLmN9WmLfv0E&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=PKUym0x7MN78_o8PuDe_-g&_nc_ss=7a32e&oh=00_AfzQmRyrJzcaWCh3m_NsFe8mwxUsiR6WaVZxgYgUR3_ymA&oe=69C9DBF5",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/625973079_17880626367461585_4855491872344931056_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=104&ig_cache_key=MzgyNTIzMTczNzQxMjc3MTM2NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=v-iDmFSPBUIQ7kNvwEmYjiJ&_nc_oc=Ado20W01ergvcg9_LMYS62avBNmCBeFWCeOrgNiR-LMVCjdaWS1PTXMvaCoP7TDXrmI&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=IQHRCgF0dXZseHqQsZNf8A&_nc_ss=7a32e&oh=00_Afz2DEdx2tu_bjcf6nHURd-phuLPLyXuA2DJZ8H_Z78Xbg&oe=69C9C722",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/625969313_17880736845461585_574900152657375636_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgyNTk0MDI4NjQ5Nzk3MDc2MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=ZRJjwK8l160Q7kNvwHaQaIH&_nc_oc=Adq0jBcg1Te89yTBg1HkpFFleMnM-_j29bvEQF0B9JkbbpFkUSzWhIERqu-uonndd90&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=IQHRCgF0dXZseHqQsZNf8A&_nc_ss=7a32e&oh=00_Afzf_NEpe_4OM6yFABbId9P8OmJ7LjvEPfYm5i3BG_LLNw&oe=69C9AF69",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/588530337_17873425788461585_5863626180850670455_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=Mzc3OTc5NjcwMzk0NzkwNjYxNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=UUMU8eqsutQQ7kNvwGxQx3X&_nc_oc=AdrNceaL0UoOCzSRssd1s1KiCFpa1x5hcglr9Fq9pQR6DW3zjyYPvw9V3FnBapyloP0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=o8oLRhVe7eGKFofv8BjHgw&_nc_ss=7a32e&oh=00_Afx26bOSLb5EO2_v-9i2RZJw4QfAZD17MvpqTRQ1cVhJwQ&oe=69C9CEB5",
    title: "TVO's Detailing",
    service: "Premium Service"
  },
  {
    url: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/625405530_17880217725461585_5075950765564330457_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzgyMjY5MTI5NDQ2NTAzNDMzMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=_62jbRW8_i8Q7kNvwHfYOU6&_nc_oc=AdpoSpGhH3z6nXHRmlB5ciZxaIMERVBtQWGDKPdCLY5WlTUdoWtGyBuQSr6fqWBXKXw&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=IQHRCgF0dXZseHqQsZNf8A&_nc_ss=7a32e&oh=00_AfwHY-TCZRaVg9MUgdOyqnKRSbnm4CJaLOd5ON3Z3SXzKA&oe=69C9D702",
    title: "TVO's Detailing",
    service: "Premium Service"
  }
];

export default function GalleryPage() {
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
              <span className="text-gold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] font-medium mb-6 md:mb-8 block">Portfolio</span>
              <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-light leading-none tracking-tighter">
                The <br />
                <span className="italic text-white/50">Gallery.</span>
              </h1>
            </div>
            <div className="md:w-1/3 pb-2 md:pb-4">
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-lg">
                A curated selection of our recent commissions. Each vehicle represents our unwavering commitment to automotive perfection.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-24">
            {galleryImages.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.2 }}
                className={`group relative ${i % 2 === 1 ? 'md:mt-32' : ''}`}
              >
                <div className="relative overflow-hidden aspect-[4/5] bg-darker mb-4 md:mb-6">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-1000"></div>
                </div>
                
                <div className="flex justify-between items-end border-b border-white/10 pb-3 md:pb-4">
                  <div>
                    <h3 className="text-white font-serif text-xl md:text-2xl tracking-wide mb-1">{item.title}</h3>
                    <p className="text-gray-500 font-light text-[10px] md:text-sm uppercase tracking-widest">{item.service}</p>
                  </div>
                  <span className="text-white/20 font-serif text-2xl md:text-3xl font-light">
                    0{i + 1}
                  </span>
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
