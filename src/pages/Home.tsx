import { ArrowRight, CalendarDays, ChefHat, Sparkles, Star, Utensils, Users, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import LuxuryInteractiveBackground from '../components/LuxuryInteractiveBackground';

export default function Home() {
  return (
    <div className="space-y-40 md:space-y-64 pb-40 px-6 md:px-10 lg:px-20 max-w-[1600px] mx-auto">
      {/* Hero Section — Prestige Edition */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
           {/* Visual Anchor */}
           <div className="lg:col-span-12 relative h-[550px] md:h-[800px] rounded-[3rem] md:rounded-[5rem] overflow-hidden luxury-border-gold group">
              <LuxuryInteractiveBackground speedMultiplier={1.5} density={0.8} />
              
              <div className="absolute inset-x-0 bottom-0 p-10 md:p-24 flex flex-col md:flex-row justify-between items-end gap-10 z-10">
                 <div className="max-w-4xl space-y-8">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-4 border-l-2 border-secondary pl-6"
                    >
                       <span className="small-caps text-secondary tracking-[0.5em] flex items-center gap-2">
                         <Sparkles className="w-4 h-4" /> 
                         Since 1970
                       </span>
                    </motion.div>
                    
                    <div className="space-y-4">
                      <h1 className="text-5xl md:text-[6.5rem] font-headline font-light text-primary leading-[0.9] tracking-tighter drop-shadow-2xl">
                         Har khushi ka <br/> <span className="text-secondary opacity-90 italic">asli swaad</span>
                      </h1>
                      <p className="font-body text-xl md:text-2xl italic text-on-surface-variant max-w-2xl font-light">
                        "From celebrations to traditions, we craft sweetness that becomes memory."
                      </p>
                    </div>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full md:w-auto">
                    <NavLink to="/menu" className="bg-secondary text-primary px-10 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs shadow-[0_15px_40px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all hover:shadow-[0_20px_50px_rgba(212,175,55,0.6)] flex items-center justify-center gap-3 w-full sm:w-auto">
                       Explore Mithaas
                    </NavLink>
                    <NavLink to="/menu" className="bg-white/40 backdrop-blur-xl border border-secondary/30 text-primary px-10 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/60 active:scale-95 transition-all flex items-center justify-center gap-3 w-full sm:w-auto">
                       Order for Celebration
                    </NavLink>
                 </div>
              </div>
           </div>
        </div>

        {/* Floating Narrative Element */}
        <div className="hidden xl:block absolute -right-20 top-1/2 -translate-y-1/2 mix-blend-overlay animate-floating-motif">
           <div className="vertical-text small-caps opacity-30 text-primary text-xl">Hamari meethi virasat</div>
        </div>
      </section>

      {/* Philosophy Section — Breathing Room */}
      <section className="relative overflow-hidden py-10">
         <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[300px] jaali-bg jaali-bg-animated opacity-20 pointer-events-none mix-blend-multiply"></div>
         <div className="absolute top-0 left-[10%] w-24 h-24 mandala-bg animate-[mandala-spin_40s_linear_infinite] opacity-30 pointer-events-none mix-blend-multiply"></div>
         <div className="absolute bottom-0 right-[10%] w-32 h-32 mandala-bg animate-[mandala-spin_50s_linear_infinite_reverse] opacity-20 pointer-events-none mix-blend-multiply"></div>
         
         <div className="mx-auto max-w-4xl text-center space-y-12 relative z-10">
            <span className="small-caps text-secondary animate-floating-motif inline-block">Our Devotion</span>
            <h2 className="text-5xl md:text-8xl font-headline font-light italic text-primary leading-tight tracking-tighter">
              "We do not create sweets; we curate heritage moments."
            </h2>
            <div className="flex justify-center my-10">
              <svg className="w-32 h-6 calligraphy-stroke-anim" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M5 10 Q 25 20, 50 10 T 95 10" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8"/>
              </svg>
            </div>
            <p className="text-on-surface-variant text-xl md:text-2xl font-body italic leading-relaxed max-w-3xl mx-auto opacity-70">
              Each piece is a testament to fifty years of relentless purity — hand-selected Mamra almonds, Saffron from the valley, and Desi Ghee crafted in our own estates.
            </p>
         </div>
      </section>

      {/* Dine Section — Bento Grid Layout for Desktop */}
      <section className="space-y-20 relative">
        <div className="absolute -inset-20 jaali-bg jaali-bg-animated opacity-[0.03] pointer-events-none"></div>
        <div className="flex justify-between items-end relative z-10">
           <div>
             <span className="small-caps text-secondary mb-4 block">Experience Raghuveer</span>
             <h2 className="text-5xl md:text-7xl font-headline font-light italic text-primary tracking-tighter">Royal Hospitality</h2>
           </div>
           <NavLink to="/menu" className="hidden md:block small-caps text-primary border-b border-primary/20 pb-2 hover:text-secondary transition-colors">Explore All Thalis</NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto xl:h-[800px] relative z-10">
           {/* Hero Card */}
           <motion.div 
             whileHover={{ y: -10 }}
             className="md:col-span-7 bg-white rounded-[4rem] overflow-hidden luxury-border-gold flex flex-col p-12 md:p-20 relative group shadow-[0_30px_60px_rgba(87,0,0,0.05)]"
           >
              <div className="absolute top-10 right-10 luxury-border p-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ChefHat className="w-8 h-8 text-secondary" />
              </div>
              <div className="space-y-8 mt-auto relative z-10">
                 <h3 className="text-4xl md:text-6xl font-headline font-light italic text-primary tracking-tighter">The Royal Table</h3>
                 <p className="text-on-surface-variant text-lg italic max-w-lg">A sanctuary of flavors featuring our 24-course Maharaja Thali, served with the silver-spoon protocol. Perfect for family celebrations.</p>
                 <NavLink to="/book-table" className="bg-primary text-secondary px-10 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-[10px] hover:gold-glow transition-all inline-block shadow-2xl hover:scale-105">Book a Table</NavLink>
              </div>
              <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
                 <Utensils className="w-full h-full object-contain" />
              </div>
           </motion.div>

           {/* Stacked Cards */}
           <div className="md:col-span-5 grid grid-rows-2 gap-8">
              <div className="bg-primary rounded-[4rem] p-12 text-white relative overflow-hidden group luxury-border-gold">
                 <div className="absolute inset-0 ornament-bg opacity-10 animate-floating-motif"></div>
                 <h4 className="text-3xl font-headline font-light italic text-secondary mb-4 relative z-10">Intimate Events</h4>
                 <p className="text-white/60 text-sm italic mb-8 max-w-xs relative z-10">Host your legacy celebrations in our private AC chambers. Memories created over perfect meals.</p>
                 <Sparkles className="absolute -bottom-10 -right-10 w-40 h-40 text-secondary opacity-10 group-hover:scale-125 transition-transform duration-1000" />
              </div>
              <div className="bg-white rounded-[4rem] p-12 flex flex-col justify-center gap-6 luxury-border-gold overflow-hidden group shadow-[0_30px_60px_rgba(87,0,0,0.05)]">
                 <div className="flex gap-1 text-secondary">
                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                 </div>
                 <p className="text-xl font-headline italic font-medium leading-tight text-primary">"The most expensive taste in central India, yet every rupee is justified by the purity."</p>
                 <span className="small-caps opacity-30">— Estate Review</span>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Collection — Artistic Grid */}
      <section className="space-y-20 relative">
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center relative z-10"
         >
            <span className="small-caps text-secondary mb-4 block">Signature Pieces</span>
            <h2 className="text-5xl md:text-8xl font-headline font-light italic text-primary tracking-tight leading-none mb-6">Hamari Meethi Virasat</h2>
            <p className="text-on-surface-variant font-body italic max-w-xl mx-auto opacity-70">Crafted with pure desi ghee and an abundance of love. These are the sweets that have witnessed half a century of weddings, festivals, and joyous reunions.</p>
         </motion.div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {[
              { name: 'Imperial Katli', price: '₹2,400', tag: 'Signature sweet since 1970', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlm6NCzLr1LPC91vlVJQpuceXITDCjK764xy1Pu6lOduQpngbRC1g__kVmVtcUtHvSctJ7aDqRGeYa8Fv02Xr2_Sss_pXVu4SC9lvJghUBceUMMQ7TuNXqDr7t-GfwhXELWU-gRNXX2hNm8I6BjDAfxrgwUSAWCkDGCIIJopAbkVL7hgj5f5n7yKes7gxXd7GO_h8W6aQYdW7s3I6JH3SNGJnNEMrjJdHnOn7xsgLxdNj3zPYda14oyIZYc4mqetc3NvxNeaRSBIw' },
              { name: 'Saffron Peda', price: '₹1,800', tag: 'Made with pure desi ghee', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCthILhOrJMRr7rJ0uZoebUObnfL0uu12gyIONSmYabL66j10PCYlA_0hZeh2wafJPsLvuKJrNSOyCamTvNi-1RqbGEf25PFjVLkgklsCznL0yYIa_9Ozd7JtiwTA6DlObUDeUYUZMr911K8s2mnR2VPgR7GZuHByLzsFsgpmIXu_MjsKl4vFgBcqbamxzZD9bka7SVXgPJ0vpCEOiaMIHQ6-PkeaAVOy73Pa6PQ6nao7U2V86omc48gPV1qP6kzB2rhDc9Mw6m5U4' },
              { name: 'Heritage Ladoo', price: '₹1,200', tag: 'Festive bestseller', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrwLmmqxvNuzCkhYHnWi3wGhU8AHTnx4qMMbBRP1JA2f_iSUDYnDkAkrt8Y2ZOH19csDYPjlzAL1dPj9BZ4E_WxPefX6lOF88Vmm40WUaVRSuDP4nWby0UBmfwKVlCmtuAkdM9WJdfEajD0f5CIo3zhqBGAUpDnPIRn2XJ5-iel5oPR8oEjbU5Ge2fsrpBtlXhnpCCogzROltfJ8hhYYGl9XdOlIq4twx4a0EMdLqWnisDEfoOY8296GqsD-EqwZe4CcDfklJgDQ' },
              { name: 'Royal Pista Roll', price: '₹3,200', tag: 'Rich Kashmiri Pistachios', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUgGBrIQ-7bWaj-eLPDwa0a_KG_L1wTiej6mv28HOtUz5IrQhwFZNa9uF2BBfY17pnRJ9vHgGijj4fSR7DSqd4eyeADtNUn_UOdmEWdTxGwRqXIujc9EMIxpovai1_VQLgvO8HUxpujYWHgLVbUS1TLlQhz-sWEzRxvbD0V4GhfXe3jZCLWlDJto__EFG9qb9VD57P0lDfzkgiXssVi90OKplHtN2MQNw19CT1KngR39txYZrDmcvWKGmgZyccoy8ut6dBIGXqHqY' }
            ].map((item, i) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col"
              >
                 <div className="relative aspect-[3/4] rounded-[3rem] md:rounded-[5rem] overflow-hidden luxury-border-gold mb-6 group shadow-[0_20px_50px_rgba(87,0,0,0.05)] hover:shadow-[0_25px_60px_rgba(212,175,55,0.15)] transition-all duration-700">
                    <motion.img 
                      initial={{ scale: 1.2 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                      src={item.img} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://picsum.photos/seed/${item.name}/600/800`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700"></div>
                    <div className="absolute top-6 left-6 right-6">
                       <span className="bg-white/90 backdrop-blur-sm text-primary text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">{item.tag}</span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                       <NavLink to="/menu" className="bg-secondary text-primary px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:scale-110 active:scale-95 transition-transform">Taste Memory</NavLink>
                    </div>
                 </div>
                 <h3 className="text-3xl font-headline font-light italic text-primary text-center mb-1 group-hover:text-secondary transition-colors">{item.name}</h3>
                 <p className="small-caps text-on-surface-variant text-center opacity-60">From {item.price}</p>
              </motion.div>
            ))}
         </div>
      </section>

      {/* Gifting Section — New Addition */}
      <section className="bg-primary rounded-[4rem] p-10 md:p-32 relative overflow-hidden text-center luxury-border-gold shadow-[0_40px_100px_rgba(87,0,0,0.2)]">
         <div className="absolute inset-0 ornament-bg opacity-10 animate-floating-motif-reverse"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent jaali-bg-animated mix-blend-color-dodge opacity-20"></div>
         
         {/* Animated Rajasthani Mandala */}
         <svg viewBox="0 0 100 100" className="absolute -top-32 -left-32 md:-top-48 md:-left-48 w-96 h-96 md:w-[600px] md:h-[600px] text-secondary opacity-[0.03] animate-[spin_40s_linear_infinite] pointer-events-none">
             <path fill="currentColor" d="M50 0 L56 22 Q70 20 80 10 L76 30 Q90 35 100 50 L76 70 Q70 80 80 90 L56 78 Q50 95 50 100 L44 78 Q30 80 20 90 L24 70 Q10 65 0 50 L24 30 Q30 20 20 10 L44 22 Q50 5 50 0 Z" />
             <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
             <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
             <circle cx="50" cy="50" r="8" fill="currentColor" />
             <path d="M50 30 L50 70 M30 50 L70 50 M35 35 L65 65 M35 65 L65 35" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2"/>
         </svg>
         
         <div className="relative z-10 max-w-4xl mx-auto space-y-10">
            <span className="small-caps text-secondary">The Art of Gifting</span>
            <h2 className="text-5xl md:text-[5.5rem] font-headline font-light italic text-white leading-[0.9] tracking-tighter drop-shadow-2xl">
               Gift the Taste<br/><span className="text-secondary">of Celebration</span>
            </h2>
            <p className="text-white/80 font-body italic text-xl md:text-2xl max-w-2xl mx-auto">
               "Sirf mithai nahi — yaadein bhejiye." From magnificent Shaadi hampers to exquisite festival boxes, curate a customized legacy gift.
            </p>
            <div className="pt-8">
               <NavLink to="/custom" className="bg-secondary text-primary px-12 py-6 rounded-[2.5rem] font-bold uppercase tracking-[0.3em] text-xs shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:scale-105 transition-all hover:shadow-[0_25px_60px_rgba(212,175,55,0.5)] inline-block">
                  Curate Your Box
               </NavLink>
            </div>
         </div>

         {/* Shimmering Sparkles */}
         <motion.div 
            animate={{ 
               opacity: [0.03, 0.08, 0.03],
               scale: [1, 1.05, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 pointer-events-none"
         >
            <Sparkles className="w-64 h-64 text-secondary" />
         </motion.div>
         
         <motion.div 
            animate={{ 
               opacity: [0.02, 0.06, 0.02],
               scale: [0.9, 1, 0.9],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-20 -right-20 pointer-events-none"
         >
            <Sparkles className="w-96 h-96 text-secondary" />
         </motion.div>
      </section>

      {/* Locations Gallery Section */}
      <section className="bg-primary/5 rounded-[6rem] p-12 md:p-32 space-y-20 relative overflow-hidden">
         <div className="flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
            <div className="space-y-6 max-w-lg">
               <span className="small-caps text-secondary">The Estate</span>
               <h2 className="text-5xl md:text-8xl font-headline font-light italic text-primary leading-none tracking-tighter">Visit Our <br/>Inner Sanctum</h2>
               <p className="text-on-surface-variant text-lg italic leading-relaxed">Located in the heart of Amravati, our flagship store is a masterpiece of colonial architecture and modern luxury.</p>
               <a 
                 href="https://maps.google.com/?q=Raghuveer+Sweets+Amravati" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="bg-primary text-secondary px-10 py-5 rounded-2xl small-caps hover:gold-glow active:scale-95 transition-all inline-block"
               >
                 Directions To Heritage
               </a>
            </div>
            
            <div className="w-full md:w-1/2 aspect-video rounded-[4rem] overflow-hidden luxury-border-gold shadow-2xl relative">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwRh2giW3jLLesI3qbW4wNhDuzayKrUyGOCHLctvCuochUdQmbWaVa0JZVe39DhykOOnXuoBQ_2GQPOy7iNLv_sAXK6qgZOS-gsH0MziXWSHrRLCtMJXfl7LppjJXQ4-gqYNOTTJ_25F9ZtW5zmTfQ3yA0hgqVN2JF6H4WTOOdhgW7TDkWXdbEWDKe_JN2FmOVg2fLOaIY1GOoM2ExjOtVaYUmydaP2iULLF0UBW7nxxvaht5w6B_1mOl4XcorCTRlneiw7x54r8U" 
                  alt="Store Front" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://picsum.photos/seed/restaurant/1200/800";
                  }}
                />
                <div className="absolute inset-0 bg-primary/10"></div>
            </div>
         </div>
      </section>
    </div>
  );
}
