import { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../constants';
import { Filter, Minus, Plus, Search, ShoppingBag, Sparkles, Star, Tag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('mithai');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const navigate = useNavigate();
  const addToCart = useStore(state => state.addToCart);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'premium', label: 'Premium' },
    { id: 'festival', label: 'Festival' },
    { id: 'veg', label: 'Eggless' },
  ];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || 
                          (activeFilter === 'premium' && product.tags?.includes('Premium')) ||
                          (activeFilter === 'festival' && product.tags?.includes('Festival')) ||
                          (activeFilter === 'veg' && true); // Mock veg assume all true for now or add to data
    return matchesCategory && matchesSearch && matchesFilter;
  });

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.image
    });
    toast.success(`${product.name} added to your casket.`);
  };

  return (
    <div className="space-y-24 md:space-y-40 pb-40 relative">
      <div className="absolute -inset-20 jaali-bg opacity-[0.03] pointer-events-none"></div>
      
      {/* Header — Prestige Intro */}
      <header className="flex flex-col lg:flex-row justify-between items-end gap-12 relative z-10">
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-4">
             <div className="w-12 h-px bg-secondary"></div>
             <span className="small-caps text-secondary">The Collection</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-headline font-light italic text-primary tracking-tighter leading-none">Hamari Meethi <span className="text-secondary">Virasat</span></h1>
          <p className="text-on-surface-variant italic font-medium text-xl md:text-2xl opacity-70 max-w-xl">"A curated anthology of artisanal delights, crafted with pure desi ghee and devotion since 1970."</p>
        </div>
        
        <div className="w-full lg:w-96 space-y-4">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-primary opacity-30 group-focus-within:opacity-100 transition-opacity" />
            <input 
              type="text" 
              placeholder="Inquire products..." 
              className="w-full bg-white border luxury-border-gold rounded-full py-5 pl-16 pr-8 focus:ring-4 focus:ring-primary/2 transition-all italic text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 justify-center lg:justify-end">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`small-caps px-4 py-2 rounded-full border transition-all ${
                  activeFilter === filter.id ? 'bg-primary text-secondary border-primary shadow-lg' : 'text-primary/40 border-primary/5 hover:border-primary/20'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Category Navigation — Minimalist Scroll */}
      <div className="border-y luxury-border py-8 flex items-center justify-center overflow-x-auto no-scrollbar gap-12 md:gap-24">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`small-caps whitespace-nowrap transition-all relative group ${
              selectedCategory === cat.id ? 'text-primary' : 'text-primary/20 hover:text-primary/60'
            }`}
          >
            {cat.label}
            {selectedCategory === cat.id && (
                <motion.div layoutId="catUnderline" className="absolute -bottom-4 left-0 right-0 h-0.5 bg-secondary shadow-sm" />
            )}
          </button>
        ))}
      </div>

      {/* Product Gallery — Oval-Masked Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-24">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, i) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i % 3 * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="relative aspect-[4/5] mb-10 overflow-hidden rounded-[10rem] luxury-border-gold group-hover:shadow-[0_40px_100px_rgba(87,0,0,0.15)] transition-all duration-700">
                <img 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[2000ms] group-hover:scale-110" 
                  src={product.image} 
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://picsum.photos/seed/${product.name}/600/800`;
                  }}
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:opacity-0 transition-opacity"></div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                   <button className="bg-secondary text-primary px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] shadow-[0_15px_40px_rgba(212,175,55,0.4)] hover:scale-110 transition-transform" onClick={() => handleAddToCart(product)}>
                     Mithaas Ghar Le Jaiye
                   </button>
                </div>
              </div>

              <div className="text-center space-y-4">
                <div className="flex flex-col items-center justify-center gap-2">
                   <h3 className="text-3xl font-headline font-light italic text-primary leading-tight tracking-tight group-hover:text-secondary transition-colors">{product.name}</h3>
                   <span className="bg-primary/5 text-primary text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">{product.tags?.includes('Premium') ? 'Signature Heritage' : 'Pure Desi Ghee'}</span>
                </div>
                <p className="text-on-surface-variant text-sm font-medium italic leading-relaxed opacity-60 line-clamp-2 max-w-xs mx-auto group-hover:opacity-100 transition-opacity">
                  "{product.description}"
                </p>
                <div className="flex flex-col items-center gap-2 pt-2">
                   <span className="small-caps text-secondary/40 text-[10px]">Market Valuation</span>
                   <span className="text-4xl font-headline font-light text-primary italic">₹{product.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Custom Request Callout */}
      <section className="bg-primary p-20 md:p-32 rounded-[6rem] relative overflow-hidden text-center group">
         <div className="absolute inset-0 ornament-bg opacity-10"></div>
         <div className="relative z-10 space-y-12">
            <span className="small-caps text-secondary"> Bespoke Experience</span>
            <h2 className="text-5xl md:text-8xl font-headline font-light italic text-secondary leading-none tracking-tighter max-w-4xl mx-auto">
               "Can't find your childhood memory? We'll recreate it for you."
            </h2>
            <div className="w-24 h-px bg-secondary/20 mx-auto"></div>
            <button onClick={() => navigate('/custom')} className="bg-secondary text-primary px-12 py-6 rounded-2xl small-caps hover:gold-glow hover:scale-110 transition-all">Consult Our Master Chef</button>
         </div>
      </section>
    </div>
  );
}
