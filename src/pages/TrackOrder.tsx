import { Check, Clock, Package, Truck, MapPin, Phone, ShieldCheck, Sparkles, Receipt } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';

export default function TrackOrder() {
  const [latestOrder, setLatestOrder] = useState<any>(null);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(1));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs[0].data();
        setLatestOrder({ id: snapshot.docs[0].id, ...data });
      }
    });
    return () => unsubscribe();
  }, []);

  const getStepStatus = (orderStatus: string, stepIndex: number) => {
    const statuses = ['new', 'preparing', 'ready', 'delivered'];
    const currentIdx = statuses.indexOf(orderStatus || 'new');
    
    if (currentIdx > stepIndex) return 'completed';
    if (currentIdx === stepIndex) return 'active';
    return 'pending';
  };

  const currentStatusIndex = latestOrder ? ['new', 'preparing', 'ready', 'delivered'].indexOf(latestOrder.status || 'new') : 0;
  const progressPercent = latestOrder ? Math.max(0, (currentStatusIndex / 3) * 100) : 0;

  const steps = [
    { id: 1, title: 'Order Confirmed', time: 'Received', status: getStepStatus(latestOrder?.status, 0), icon: Receipt, desc: 'Your royal order has been received and verified.' },
    { id: 2, title: 'Heritage Prep', time: 'In Progress', status: getStepStatus(latestOrder?.status, 1), icon: Package, desc: 'Our artisans are hand-packaging each delight with care.' },
    { id: 3, title: 'Quality Assurance', time: 'Waiting', status: getStepStatus(latestOrder?.status, 2), icon: ShieldCheck, desc: 'Final inspection for freshness and aesthetics.' },
    { id: 4, title: 'Royal Dispatch', time: 'Pending', status: getStepStatus(latestOrder?.status, 3), icon: Truck, desc: 'Your caskets are being dispatched to your doorstep.' },
  ];

  return (
    <div className="space-y-16 pb-40">
      <header className="space-y-6 relative z-10 pt-10">
        <div className="absolute inset-0 jaali-bg opacity-5 -z-10 pointer-events-none mix-blend-multiply"></div>
        <div className="flex items-center gap-3">
           <div className="w-12 h-px bg-secondary"></div>
           <span className="small-caps text-secondary">Live Intelligence</span>
        </div>
        <h1 className="text-display italic text-primary">Mithaas in <br/><span className="text-secondary">Transit</span></h1>
        <p className="text-on-surface-variant font-body italic text-xl opacity-70">"Patience brings the sweetest rewards." Follow your collection from our heritage kitchen straight into your heart.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Tracker Container */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[4rem] p-10 md:p-16 shadow-[0_30px_100px_rgba(87,0,0,0.08)] border border-primary/5 relative overflow-hidden group transition-all hover:border-secondary/20">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-[6rem] flex items-center justify-center p-10">
                <Sparkles className="w-20 h-20 text-secondary opacity-10 animate-pulse" />
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
              <div>
                <span className="text-[10px] font-black text-primary/40 uppercase tracking-[0.4em] block mb-2">Heritage Identifier</span>
                <div className="flex items-center gap-3">
                   <h2 className="text-3xl font-headline font-black text-primary tracking-tighter italic">#{latestOrder ? latestOrder.id.slice(0,8).toUpperCase() : 'NO-ORDER'}</h2>
                   <div className="bg-green-500/10 text-green-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-green-200">{latestOrder?.status || 'Processing'}</div>
                </div>
              </div>
              <div className="md:text-right">
                 <span className="text-[10px] font-black text-primary/40 uppercase tracking-[0.4em] block mb-2">Package Volume</span>
                 <p className="font-headline font-bold text-xl text-primary italic">
                   {latestOrder?.items ? latestOrder.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0} Imperial Caskets
                 </p>
              </div>
            </div>

            {/* Visual Timeline — Progress Bar Vertical */}
            <div className="space-y-12 relative pl-4 md:pl-0">
              <div className="absolute left-6 md:left-8 top-2 bottom-2 w-[3px] bg-primary/5 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ height: 0 }}
                   animate={{ height: `${progressPercent}%` }}
                   transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                   className="bg-primary w-full shadow-[0_0_20px_rgba(87,0,0,0.6)]"
                 />
              </div>

              {steps.map((step, i) => {
                const Icon = step.icon;
                const isActive = step.status === 'active';
                const isCompleted = step.status === 'completed';

                return (
                  <motion.div 
                    key={step.id} 
                    className="flex items-start gap-10 relative z-10 group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2, duration: 0.8 }}
                  >
                    <div className={`w-14 h-14 md:w-16 md:h-16 rounded-[1.5rem] flex items-center justify-center transition-all duration-700 relative ${
                      isCompleted ? 'bg-primary text-secondary shadow-[0_10px_30px_rgba(87,0,0,0.3)] scale-110' : 
                      isActive ? 'bg-white border-4 border-primary text-primary shadow-2xl scale-125 gold-glow' : 
                      'bg-surface-container text-primary/30'
                    }`}>
                      <Icon className={`w-6 h-6 md:w-8 md:h-8 ${isActive ? 'animate-pulse' : ''}`} />
                      {isCompleted && (
                        <div className="absolute -bottom-1 -right-1 bg-secondary text-primary w-6 h-6 rounded-full flex items-center justify-center border-2 border-primary shadow-lg">
                          <Check className="w-4 h-4 stroke-[4]" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 pt-2">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2 gap-2">
                        <h3 className={`font-headline font-black text-2xl tracking-tight italic ${
                          isCompleted ? 'text-primary' : isActive ? 'text-primary' : 'text-on-surface-variant/40'
                        }`}>
                          {step.title}
                        </h3>
                        <span className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em]">{step.time}</span>
                      </div>
                      <p className={`text-sm font-medium italic leading-relaxed max-w-lg ${
                        isCompleted ? 'text-on-surface-variant' : isActive ? 'text-on-surface' : 'text-on-surface-variant/20'
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Support Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
            <div className="bg-primary rounded-[3.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 opacity-10 ornament-bg pointer-events-none"></div>
               <div className="relative z-10 space-y-10">
                  <div className="flex items-center gap-4">
                     <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center border border-secondary/30">
                        <Phone className="w-6 h-6 text-secondary" />
                     </div>
                     <div>
                        <h4 className="text-secondary font-headline font-black text-xl italic tracking-tight">Need Assistance?</h4>
                        <p className="text-[9px] uppercase font-black tracking-widest text-secondary/60">Contact Royal Support</p>
                     </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 bg-white/5 p-5 rounded-[2rem] border border-white/10 group-hover:bg-white/10 transition-colors">
                       <MapPin className="text-secondary w-6 h-6" />
                       <div>
                          <p className="text-[8px] uppercase font-black text-white/40 tracking-widest mb-1">Destination</p>
                          <p className="font-bold text-sm italic">{latestOrder?.address || 'Pickup at Store'}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 bg-white/5 p-5 rounded-[2rem] border border-white/10 group-hover:bg-white/10 transition-colors">
                       <Receipt className="text-secondary w-6 h-6" />
                       <div>
                          <p className="text-[8px] uppercase font-black text-white/40 tracking-widest mb-1">Estimated Value</p>
                          <p className="font-headline font-black text-lg italic tracking-[0.4em] text-secondary">₹{latestOrder?.totalAmount || '0'}</p>
                       </div>
                    </div>
                  </div>

                  <button className="w-full bg-secondary text-primary py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
                     View Complete Bill
                  </button>
               </div>
            </div>

            {/* Trust Badge */}
            <div className="bg-surface-container-low p-8 rounded-[3rem] border border-primary/5 flex items-center gap-5 italic text-sm font-medium text-on-surface-variant text-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary opacity-30" />
              Raghuveer Sealed: Freshness Assured
            </div>
        </div>
      </div>
    </div>
  );
}
