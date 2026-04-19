import { ReactNode, useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, UtensilsCrossed, Sparkles, ShoppingBag, Search, User, Truck, X, Plus, Minus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AIAssistant from './AIAssistant';
import { useStore } from '../store';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { PRODUCTS, CATEGORIES } from '../constants'; // For Search functionality

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isStaffDashboard = location.pathname === '/staff';
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Use Zustand store for cart
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useStore();
  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast.error("Your casket is empty.");
      return;
    }
    
    setIsCheckingOut(true);
    try {
      const orderRef = await addDoc(collection(db, 'orders'), {
        items: cartItems,
        totalAmount: total + 40,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      toast.success("Order Confirmed! Your heritage casket is being prepared.");
      clearCart();
      setIsCartOpen(false);
      navigate('/track');
    } catch (error) {
      console.error("Error creating order: ", error);
      toast.error("There was an issue processing your request. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  const searchResults = PRODUCTS.filter(product => 
    searchQuery.trim() !== '' && 
    (product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
     product.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
     CATEGORIES.find(c => c.id === product.category)?.label.toLowerCase().includes(searchQuery.toLowerCase())
    )
  ).slice(0, 4);

  // Close search when route changes
  useEffect(() => {
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-surface ornament-bg selection:bg-primary/20 selection:text-primary flex flex-col">
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-surface/95 backdrop-blur-xl flex flex-col pt-32 px-6 pb-6 overflow-y-auto"
          >
            <div className="absolute inset-0 jaali-bg opacity-5 pointer-events-none mix-blend-multiply"></div>
            
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-10 right-10 p-4 bg-white rounded-full shadow-xl hover:scale-110 transition-all text-primary luxury-border-gold z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-8 h-8 text-secondary" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Search our Meethi Virasat..." 
                  className="w-full bg-white/50 backdrop-blur-md border-2 border-secondary/30 rounded-full py-8 pl-24 pr-12 text-3xl font-headline font-light italic text-primary focus:outline-none focus:border-secondary focus:bg-white shadow-[0_20px_50px_rgba(212,175,55,0.1)] transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </motion.div>

              {searchQuery && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6"
                >
                  <span className="small-caps text-secondary ml-4">Discovered Curations ({searchResults.length})</span>
                  
                  {searchResults.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {searchResults.map(product => (
                        <div 
                          key={product.id}
                          className="bg-white rounded-[2rem] p-4 flex gap-6 items-center luxury-border-gold hover:shadow-[0_20px_40px_rgba(87,0,0,0.08)] transition-all cursor-pointer group"
                          onClick={() => {
                            setIsSearchOpen(false);
                            navigate('/menu');
                          }}
                        >
                          <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-headline italic text-2xl text-primary">{product.name}</h4>
                            <p className="small-caps opacity-60">₹{product.price} • {product.unit}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 px-6">
                      <p className="font-headline italic text-3xl text-primary/40">"No memory matches your inquiry. Please explore our full menu."</p>
                      <button onClick={() => { setIsSearchOpen(false); navigate('/menu'); }} className="mt-8 small-caps text-secondary underline hover:text-primary transition-colors">Browse Full Menu</button>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Multi-Mode Navigation */}
      {!isStaffDashboard && (
        <>
          {/* Top Navbar — Elevated for Desktop */}
          <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-500">
            <div className="mx-auto max-w-[1600px] px-6 py-6 md:py-8 flex justify-between items-center glass-surface mt-4 md:mt-6 rounded-[2rem] md:rounded-[3rem] mx-4 md:mx-10 border border-white/40">
              <NavLink to="/" className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-all">
                  <span className="text-secondary font-headline font-black text-2xl italic">R</span>
                </div>
                <div className="flex flex-col">
                  <span className="small-caps leading-none mb-1 text-secondary opacity-80">Est. 1970</span>
                  <span className="font-headline font-black text-2xl text-primary tracking-tighter italic">Raghuveer</span>
                </div>
              </NavLink>

              {/* Desktop Center Nav */}
              <nav className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
                {[
                  { name: 'Virasat', path: '/' },
                  { name: 'Mithai Menu', path: '/menu' },
                  { name: 'Gift A Memory', path: '/custom' },
                  { name: 'Tracker', path: '/track' }
                ].map(link => (
                  <NavLink 
                    key={link.path} 
                    to={link.path}
                    className={({ isActive }) => `small-caps transition-all relative group ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-2 left-0 right-0 h-0.5 bg-secondary origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100 ${location.pathname === link.path && 'scale-x-100'}`}></span>
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="p-3 hover:bg-white/50 rounded-2xl text-primary active:scale-95 transition-all hidden md:flex items-center gap-3 border border-transparent hover:border-primary/5"
                >
                  <Search className="w-5 h-5" />
                  <span className="small-caps hidden xl:block">Search Mithaas</span>
                </button>
                <div className="h-6 w-px bg-primary/10 hidden md:block" />
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-4 bg-primary text-secondary rounded-[1.5rem] shadow-[0_15px_30px_rgba(87,0,0,0.3)] hover:scale-105 active:scale-95 transition-all group overflow-hidden border border-secondary/20"
                >
                  <div className="gold-shimmer opacity-40 mix-blend-screen"></div>
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="text-[11px] font-black uppercase tracking-widest hidden md:block">The Casket</span>
                  </div>
                  {cartItems.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-primary text-[9px] font-black flex items-center justify-center rounded-lg shadow-md border-2 border-primary">{cartItems.length}</span>}
                </button>
              </div>
            </div>
          </header>

          {/* Side Branding — Prestige Element for Desktop */}
          <div className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col items-center gap-12 z-40">
             <div className="vertical-text small-caps opacity-30 whitespace-nowrap">Authentic Indian Gastronomy</div>
             <div className="w-px h-24 bg-primary/10"></div>
             <NavLink to="/profile" className="w-12 h-12 rounded-2xl border border-primary/10 flex items-center justify-center hover:bg-primary hover:text-secondary hover:gold-glow transition-all">
                <User className="w-5 h-5" />
             </NavLink>
          </div>
        </>
      )}

      {/* Slide-in Cart Drawer — Optimized for Premium feel */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-primary/60 backdrop-blur-xl z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 150 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-surface z-[70] shadow-2xl flex flex-col border-l luxury-border-gold overflow-hidden"
            >
              {/* Drawer Content — Refined */}
              <div className="p-10 border-b border-primary/5 flex justify-between items-center bg-white/50 backdrop-blur-md">
                <div className="space-y-1">
                   <h2 className="text-4xl font-headline font-black text-primary italic leading-none tracking-tighter">Imperial Casket</h2>
                   <p className="small-caps opacity-50">Review your selected heritage pieces</p>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-4 bg-primary/5 hover:bg-primary/10 active:scale-90 rounded-2xl text-primary transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 space-y-10 no-scrollbar">
                 {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
                      <ShoppingBag className="w-16 h-16 text-primary" />
                      <p className="font-headline italic text-primary text-xl">Your heritage casket is empty</p>
                    </div>
                 ) : cartItems.map((item) => (
                   <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={item.id} className="flex gap-8 group relative"
                   >
                     <div className="w-24 h-32 rounded-[2rem] overflow-hidden luxury-border-gold flex-shrink-0 relative">
                       <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" referrerPolicy="no-referrer" />
                       <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                     </div>
                     <div className="flex-1 flex flex-col py-2">
                        <div className="flex justify-between items-start mb-2">
                           <h3 className="font-headline font-bold text-2xl text-primary italic leading-tight">{item.name}</h3>
                           <button onClick={() => removeFromCart(item.id)} className="text-on-surface-variant/40 hover:text-primary transition-colors">
                             <Trash2 className="w-5 h-5" />
                           </button>
                        </div>
                        <p className="small-caps text-secondary mb-6">Signature Collection</p>
                        
                        <div className="mt-auto flex items-center justify-between">
                           <div className="flex items-center gap-4 bg-surface-container rounded-2xl p-1 border border-primary/5">
                              <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-xl hover:bg-white flex items-center justify-center text-primary transition-colors"><Minus className="w-4 h-4" /></button>
                              <span className="font-black text-sm w-6 text-center">{item.qty}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-lg transition-transform active:scale-90"><Plus className="w-4 h-4" /></button>
                           </div>
                           <span className="text-2xl font-headline font-black text-primary italic">₹{item.price * item.qty}</span>
                        </div>
                     </div>
                   </motion.div>
                 ))}
              </div>

              {cartItems.length > 0 && (
                <div className="p-10 bg-white/50 backdrop-blur-3xl border-t luxury-border-gold space-y-8">
                  <div className="space-y-4">
                     <div className="flex justify-between items-end">
                        <div className="space-y-1">
                          <span className="small-caps text-primary">Valuation Total</span>
                          <p className="text-xs text-on-surface-variant italic">Awaiting final tax calculations</p>
                        </div>
                        <span className="text-5xl font-headline font-black text-primary italic tracking-tighter leading-none">₹{total + 40}</span>
                     </div>
                  </div>
                  <button onClick={handleCheckout} disabled={isCheckingOut} className="w-full bg-primary text-secondary py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] shadow-[0_15px_40px_rgba(87,0,0,0.3)] hover:gold-glow hover:scale-[1.02] active:scale-95 transition-all relative overflow-hidden group disabled:opacity-70 disabled:hover:scale-100">
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
                    {isCheckingOut ? 'Sealing Casket...' : 'Mithaas Ghar Le Jaiye'}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Royal AI Assistant */}
      {!isStaffDashboard && <AIAssistant />}

      {/* Main Content Area — Responsive Logic */}
      <main className={`flex-1 ${!isStaffDashboard ? 'pt-40 md:pt-48 pb-40' : 'pt-4 pb-4'} px-4 md:px-10 lg:px-20 max-w-[1800px] mx-auto w-full relative z-10`}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </main>

      {/* Premium Bottom Navigation — Mobile Only */}
      {!isStaffDashboard && (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 md:px-6 pb-10 pt-5 bg-white/95 backdrop-blur-3xl lg:hidden border-t luxury-border-gold shadow-[0_-15px_60px_rgba(0,0,0,0.05)]">
          {[
            { to: '/', icon: Home, label: 'Virasat' },
            { to: '/menu', icon: UtensilsCrossed, label: 'Thali' },
            { isButton: true, icon: Search, label: 'Search', action: () => setIsSearchOpen(true) },
            { to: '/custom', icon: Sparkles, label: 'Gift' },
            { to: '/track', icon: Truck, label: 'Track' },
          ].map((item, index) => (
            item.isButton ? (
              <button
                key="search-btn"
                onClick={item.action}
                className="flex flex-col items-center justify-center gap-1 transition-all duration-500 scale-90 text-on-surface-variant/40 hover:text-primary focus:outline-none"
              >
                <item.icon className="w-6 h-6" />
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] transition-opacity opacity-0 group-hover:opacity-100">{item.label}</span>
              </button>
            ) : (
              <NavLink 
                key={item.to}
                to={item.to!} 
                className={({ isActive }) => `flex flex-col items-center justify-center gap-1 transition-all duration-500 scale-90 ${isActive ? 'text-primary scale-110' : 'text-on-surface-variant/40'}`}
              >
                <item.icon className={`w-6 h-6 ${location.pathname === item.to && 'fill-primary/5 stroke-[2.5]'}`} />
                <span className={`text-[8px] font-bold uppercase tracking-[0.2em] transition-opacity ${location.pathname === item.to ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
                {location.pathname === item.to && (
                  <motion.div layoutId="navMarker" className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(212,175,55,1)]" />
                )}
              </NavLink>
            )
          ))}
        </nav>
      )}

      {/* Premium Maroon Traditional Gujarati/Rajasthani Footer */}
      <footer className="w-full flex-col mt-auto relative z-10 bg-[#570000] overflow-hidden pt-36 pb-32 md:pt-48 md:pb-12 shadow-[0_-20px_50px_rgba(87,0,0,0.3)] border-t-[3px] border-[#D4AF37] flex">
         {/* Deep Gradient Base */}
         <div className="absolute inset-0 bg-gradient-to-t from-[#2a0000] to-transparent pointer-events-none z-0"></div>

         {/* Hanging Mandalas border top */}
         <div className="absolute top-0 left-0 w-[200%] md:w-full h-[120px] md:h-[150px] flex justify-around items-start opacity-100 z-20 pointer-events-none drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]" style={{ transform: 'translateX(-5%)' }}>
            {Array.from({ length: 16 }).map((_, i) => (
               <div key={i} className="relative w-[150px] md:w-[220px] h-[90px] md:h-[130px] shrink-0 -mx-6 md:-mx-10 animate-floating-motif" style={{ animationDelay: `${i * 0.2}s` }}>
                  <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
                     {/* Outer Teal / Green base */}
                     <circle cx="100" cy="0" r="95" fill="#0B4B46" stroke="#D4AF37" strokeWidth="4" />
                     {/* Outer teal dots */}
                     <circle cx="12" cy="40" r="4" fill="#D4AF37" />
                     <circle cx="188" cy="40" r="4" fill="#D4AF37" />
                     <circle cx="45" cy="80" r="4" fill="#D4AF37" />
                     <circle cx="155" cy="80" r="4" fill="#D4AF37" />
                     {/* Orange scalloped layer */}
                     <path d="M15 0 A85 85 0 0 0 185 0 Z" fill="#D2691E" stroke="#D4AF37" strokeWidth="2" strokeDasharray="8 4" />
                     {/* Thick Maroon Core Layer */}
                     <circle cx="100" cy="0" r="65" fill="#900C3F" stroke="#D4AF37" strokeWidth="3" />
                     {/* Mandala Petal paths inside */}
                     <g fill="#F1C40F" stroke="#D4AF37" strokeWidth="1.5">
                        <path d="M100 0 Q125 35 100 55 Q75 35 100 0 Z" />
                        <path d="M100 0 Q150 15 155 0 Z" />
                        <path d="M100 0 Q50 15 45 0 Z" />
                     </g>
                     {/* Accents inside Maroon core */}
                     <g fill="none" stroke="#D4AF37" strokeWidth="2">
                       <path d="M100 0 L140 35 M100 0 L60 35 M100 0 L120 50 M100 0 L80 50" strokeDasharray="3 4"/>
                     </g>
                     {/* Micro core */}
                     <circle cx="100" cy="0" r="28" fill="#0B4B46" stroke="#D4AF37" strokeWidth="2" />
                     <circle cx="100" cy="0" r="12" fill="#E67E22" />
                     
                     {/* Decorative hanging drop / dangler */}
                     <path d="M100 95 L100 115" stroke="#D4AF37" strokeWidth="2" />
                     <circle cx="100" cy="115" r="5" fill="#D4AF37" />
                     <path d="M100 115 L95 125 L105 125 Z" fill="#D4AF37" />
                  </svg>
               </div>
            ))}
         </div>

         {/* Jaali background multiplied */}
         <div className="absolute inset-0 jaali-bg jaali-bg-animated opacity-[0.15] pointer-events-none mix-blend-color-burn z-0 flex items-center justify-center"></div>

         <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-10 flex flex-col items-center text-center space-y-12">
            {/* Main Brand Logo inside footer */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#F1C40F] text-[#570000] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.4)] relative">
                 <div className="absolute inset-1 border-2 border-[#570000]/20 rounded-xl rounded-tl-[2rem] rounded-br-[2rem]"></div>
                 <span className="font-headline font-black text-4xl italic relative z-10">R</span>
              </div>
              <div>
                <h3 className="font-headline font-black text-4xl md:text-5xl text-[#FAF6F0] tracking-tighter italic drop-shadow-md">Raghuveer</h3>
                <p className="small-caps text-[#D4AF37] opacity-90 mt-2 tracking-[0.3em] drop-shadow-sm">Est. 1970 • Amravati</p>
              </div>
            </div>

            {/* Links and Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 w-full max-w-5xl text-[#FAF6F0]/80 border-y border-[#D4AF37]/20 py-12 relative overflow-hidden">
               <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D4AF37] opacity-[0.08] blur-[100px] rounded-full pointer-events-none"></div>
               
               <div className="flex flex-col gap-5 relative z-10">
                 <span className="small-caps text-[#D4AF37] font-bold tracking-widest border-b border-[#D4AF37]/10 pb-3 inline-block mx-auto uppercase">Meethi Virasat</span>
                 <NavLink to="/" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Our Philosophy</NavLink>
                 <NavLink to="/menu" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Master Chefs</NavLink>
                 <NavLink to="/track" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Purity Protocols</NavLink>
               </div>
               <div className="flex flex-col gap-5 md:border-x md:border-[#D4AF37]/20 md:px-8 relative z-10">
                 <span className="small-caps text-[#D4AF37] font-bold tracking-widest border-b border-[#D4AF37]/10 pb-3 inline-block mx-auto uppercase">Explore</span>
                 <NavLink to="/menu" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Premium Casket</NavLink>
                 <NavLink to="/custom" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Wedding Gifting</NavLink>
                 <NavLink to="/track" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic">Track Order</NavLink>
               </div>
               <div className="flex flex-col gap-5 relative z-10">
                 <span className="small-caps text-[#D4AF37] font-bold tracking-widest border-b border-[#D4AF37]/10 pb-3 inline-block mx-auto uppercase">Reach Us</span>
                 <a href="tel:+919876543210" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic active:scale-95 inline-block shrink-0">+91 98765 43210</a>
                 <a href="mailto:namaste@raghuveer.com" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic active:scale-95 inline-block shrink-0">namaste@raghuveer.com</a>
                 <a href="https://maps.google.com/?q=Raghuveer+Sweets+Amravati" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] cursor-pointer transition-colors italic active:scale-95 inline-block shrink-0">Amravati, Maharashtra</a>
               </div>
            </div>

            {/* Copyright Strip */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-5xl gap-6 pt-4">
               <span className="small-caps opacity-50 text-[#D4AF37] mb-2 md:mb-0">© 2026 Raghuveer Heritage</span>
               <div className="flex items-center gap-4 text-center">
                  <div className="w-8 md:w-16 h-px bg-[#D4AF37]/30 hidden md:block"></div>
                  <span className="font-headline font-medium italic text-[#FAF6F0]/90 text-lg md:text-2xl drop-shadow-md">The Gold Standard of Sweets</span>
                  <div className="w-8 md:w-16 h-px bg-[#D4AF37]/30 hidden md:block"></div>
               </div>
               <span className="small-caps opacity-50 text-[#D4AF37] mt-2 md:mt-0">All Rights Reserved</span>
            </div>
         </div>
      </footer>
    </div>
  );
}
