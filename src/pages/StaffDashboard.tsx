import { ArrowLeft, Clock, MoreHorizontal, Package, RefreshCw, ShoppingCart, User, TrendingUp, Bell, Search, Filter } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from 'firebase/firestore';

export default function StaffDashboard() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
    });
    return () => unsubscribe();
  }, []);

  const updateOrderStatus = async (orderId: string, currentStatus: string) => {
    let nextStatus = 'new';
    if (currentStatus === 'new' || currentStatus === 'pending') nextStatus = 'preparing';
    else if (currentStatus === 'preparing') nextStatus = 'ready';
    else if (currentStatus === 'ready') nextStatus = 'delivered';
    else return;

    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: nextStatus
      });
    } catch (e) {
      console.error("Error updating status:", e);
    }
  };

  return (
    <div className="bg-[#120000] min-h-screen text-stone-300 p-4 md:p-10 font-sans selection:bg-secondary/20 selection:text-secondary">
      {/* Top Professional Header */}
      <header className="flex flex-col lg:flex-row justify-between lg:items-center mb-12 pb-8 border-b border-white/5 gap-8">
        <div className="flex items-center gap-6">
          <NavLink to="/" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 group">
            <ArrowLeft className="w-6 h-6 text-secondary group-hover:-translate-x-1 transition-transform" />
          </NavLink>
          <div>
            <div className="flex items-center gap-3 mb-1">
               <h1 className="text-4xl font-headline font-light text-white tracking-tight italic">Control <span className="text-secondary">Panel</span></h1>
               <div className="bg-red-500 w-2 h-2 rounded-full animate-ping"></div>
            </div>
            <p className="text-[10px] text-stone-500 uppercase tracking-[0.4em] font-black">Raghuveer Heritage Amravati // Terminal Alpha</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
           <div className="relative group hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500 group-focus-within:text-secondary transition-colors" />
              <input type="text" placeholder="Search orders..." className="bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-6 text-sm focus:ring-1 focus:ring-secondary focus:bg-white/10 transition-all outline-none" />
           </div>
           <button className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              <RefreshCw className="w-4 h-4 text-secondary" />
              Sync
           </button>
           <button className="relative p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all">
              <Bell className="w-5 h-5 text-stone-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#120000]"></span>
           </button>
           <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
              <User className="w-6 h-6 text-secondary" />
           </div>
        </div>
      </header>

      {/* Stats Dynamic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Orders', val: '128', icon: ShoppingCart, color: 'text-blue-400', trend: '+12%' },
          { label: 'In Preparation', val: '12', icon: Clock, color: 'text-amber-400', trend: 'Active' },
          { label: 'Out Delivery', val: '08', icon: Package, color: 'text-emerald-400', trend: 'Live' },
          { label: 'Daily Revenue', val: '₹48,200', icon: TrendingUp, color: 'text-secondary', trend: '+18%' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/5 rounded-[2rem] p-8 hover:border-secondary/20 transition-all group relative overflow-hidden"
            >
              <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Icon className="w-24 h-24" />
              </div>
              <div className="flex justify-between items-center mb-6">
                 <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${stat.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                 </div>
                 <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/5 ${stat.color}`}>
                    {stat.trend}
                 </span>
              </div>
              <p className="text-4xl font-headline font-black text-white mb-2 tracking-tighter italic">{stat.val}</p>
              <span className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em]">{stat.label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Real-time Order Queue */}
      <div className="bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
        <div className="p-8 border-b border-white/5 bg-white/[0.02] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
           <div className="flex items-center gap-4">
              <h2 className="text-xl font-headline font-black text-white uppercase tracking-tight italic">Order Transmission Queue</h2>
              <div className="bg-emerald-500/20 text-emerald-400 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-500/30">Stable</div>
           </div>
           <div className="flex gap-3 bg-[#0a0000] p-2 rounded-2xl border border-white/5">
              <button className="text-[10px] bg-secondary text-primary px-6 py-2 rounded-xl font-black uppercase tracking-widest shadow-lg">Active</button>
              <button className="text-[10px] text-stone-500 px-6 py-2 rounded-xl font-black uppercase tracking-widest hover:text-stone-300">History</button>
              <button className="p-2 text-stone-500 hover:text-white transition-colors"><Filter className="w-4 h-4" /></button>
           </div>
        </div>
        
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[9px] font-black text-stone-500 uppercase tracking-[0.3em] border-b border-white/5 bg-white/[0.01]">
                <th className="px-10 py-6">Consignment ID</th>
                <th className="px-10 py-6">Recipient Identity</th>
                <th className="px-10 py-6">Package Details</th>
                <th className="px-10 py-6">Status Log</th>
                <th className="px-10 py-6 text-right">Valuation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((order) => (
                <tr key={order.id} className="group hover:bg-white/[0.03] transition-colors cursor-pointer" onClick={() => updateOrderStatus(order.id, order.status || 'new')}>
                  <td className="px-10 py-8">
                    <span className="text-xs font-black text-stone-400 font-mono tracking-tighter">#{order.id.slice(0,6)}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[11px] font-black text-secondary border border-white/10 group-hover:bg-secondary group-hover:text-primary transition-colors">
                          G
                       </div>
                       <div>
                          <p className="text-sm font-bold text-white tracking-tight">Guest User</p>
                          <p className="text-[9px] text-stone-600 uppercase tracking-widest mt-1 italic">
                            {order.createdAt ? new Date(order.createdAt.seconds * 1000).toLocaleTimeString() : 'Just now'}
                          </p>
                       </div>
                    </div>
                  </td>
                  <td className="px-10 py-8 max-w-sm">
                    <p className="text-xs text-stone-400 font-medium italic group-hover:text-stone-200 transition-colors w-full line-clamp-2">
                       {order.items?.map((i: any) => `${i.qty}x ${i.name}`).join(', ') || 'No items'}
                    </p>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`text-[9px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest border ${
                      (!order.status || order.status === 'new' || order.status === 'pending') ? 'bg-blue-500/10 text-blue-400 border-blue-400/30' :
                      order.status === 'preparing' ? 'bg-amber-500/10 text-amber-400 border-amber-400/30 animate-pulse' :
                      order.status === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400/30' :
                      'bg-stone-500/10 text-stone-500 border-stone-500/30'
                    }`}>
                      {order.status || 'pending'}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-6">
                       <span className="text-sm font-black text-white underline decoration-secondary/30 underline-offset-4">₹{order.totalAmount || 0}</span>
                       <button className="p-3 hover:bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all text-stone-500 hover:text-secondary">
                          <MoreHorizontal className="w-5 h-5" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <footer className="mt-16 text-center">
         <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
            <div className="w-2 h-2 rounded-full bg-secondary/50"></div>
            <div className="w-2 h-2 rounded-full bg-secondary/20"></div>
         </div>
         <p className="text-[9px] text-stone-700 uppercase tracking-[0.5em] font-black">System Terminal v4.8.0 // Node Secured // Local Time: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  );
}
