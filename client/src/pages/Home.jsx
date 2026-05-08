import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Activity, Users, ShieldCheck } from 'lucide-react';
import api from '../utils/api';

const Home = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch live data from backend to make it feel like an app
    const fetchRooms = async () => {
      try {
        const { data } = await api.get('/rooms');
        setRooms(data.slice(0, 4)); // Only grab top 4 for the dashboard
      } catch (error) {
        console.error('Error fetching rooms', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const displayRooms = rooms.length > 0 ? rooms : [
    { _id: '1', title: 'Premium Studio PG', location: 'Koramangala, Bangalore', price: 12000, capacity: 1, images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'] },
    { _id: '2', title: 'Luxury Coliving Space', location: 'HSR Layout, Bangalore', price: 15000, capacity: 2, images: ['https://images.unsplash.com/photo-1502672260266-1c1de2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'] },
    { _id: '3', title: 'Minimalist Enclave', location: 'Whitefield, Bangalore', price: 22000, capacity: 1, images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'] }
  ];

  return (
    <div className="h-screen w-full bg-background overflow-hidden flex flex-col md:flex-row relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Left Panel: Command Center */}
      <div className="w-full md:w-[45%] h-full flex flex-col justify-center px-8 lg:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
            <span className="text-xs font-mono text-muted tracking-widest uppercase">System Online</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display text-text mb-6 leading-[1.1]">
            Find Your <br />
            <span className="text-muted">Next Space.</span>
          </h1>
          
          <p className="text-muted text-lg mb-10 max-w-md leading-relaxed">
            Access our live inventory of premium, verified properties. Real-time availability, zero friction.
          </p>

          {/* Dynamic App-Like Search */}
          <div className="bg-surface border border-border p-2 rounded-2xl shadow-glow mb-8 flex items-center">
            <div className="pl-4 pr-2 text-muted">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search locations..." 
              className="bg-transparent border-none focus:outline-none text-text w-full py-3 placeholder-muted"
            />
            <button 
              onClick={() => navigate('/rooms')}
              className="bg-primary text-background px-6 py-3 rounded-xl font-medium hover:bg-primary-dim transition-colors flex items-center gap-2"
            >
              Search <ArrowRight size={16} />
            </button>
          </div>

          <div className="flex gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-display text-text mb-1">5k+</span>
              <span className="text-xs text-muted uppercase tracking-wider flex items-center gap-1"><ShieldCheck size={12}/> Verified</span>
            </div>
            <div className="flex flex-col border-l border-border pl-8">
              <span className="text-3xl font-display text-text mb-1">24/7</span>
              <span className="text-xs text-muted uppercase tracking-wider flex items-center gap-1"><Activity size={12}/> Support</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Panel: Live Data Feed */}
      <div className="hidden md:flex w-full md:w-[55%] h-full bg-surface border-l border-border flex-col relative z-10">
        <div className="absolute top-0 w-full h-24 bg-gradient-to-b from-surface to-transparent z-20 pointer-events-none" />
        <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-surface to-transparent z-20 pointer-events-none" />
        
        <div className="flex justify-between items-center px-10 pt-10 pb-4 border-b border-border z-20 bg-surface">
          <div className="flex items-center gap-2 text-text">
            <Activity size={16} className="text-accent" />
            <span className="text-sm font-medium">Live Properties</span>
          </div>
          <Link to="/rooms" className="text-xs text-muted hover:text-text transition-colors uppercase tracking-widest">
            View All
          </Link>
        </div>

        {/* Scrolling/Floating Cards */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-10 py-8 space-y-6">
          {loading ? (
            <div className="w-full h-32 border border-border rounded-xl flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            displayRooms.map((room, index) => (
              <motion.div 
                key={room._id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                whileHover={{ x: -5, transition: { duration: 0.2 } }}
                className="group flex gap-6 p-4 rounded-xl border border-border bg-background/50 hover:bg-border/50 hover:border-muted/50 transition-all cursor-pointer"
                onClick={() => navigate('/rooms')}
              >
                <div className="w-32 h-32 rounded-lg overflow-hidden shrink-0 relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img src={room.images?.[0]} alt={room.title} className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-medium text-text group-hover:text-accent transition-colors">{room.title}</h3>
                    <span className="text-primary font-mono text-sm">₹{room.price}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted text-xs mb-4">
                    <MapPin size={12} />
                    <span>{room.location}</span>
                  </div>
                  <div className="flex items-center gap-4 border-t border-border pt-3 mt-auto">
                    <div className="flex items-center gap-1 text-muted text-xs">
                      <Users size={12} />
                      <span>{room.capacity} Sharing</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
