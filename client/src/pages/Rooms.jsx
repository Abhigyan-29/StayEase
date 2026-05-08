import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await api.get('/rooms');
        setRooms(data);
      } catch (error) {
        console.error('Error fetching rooms', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const displayRooms = rooms.length > 0 ? rooms : [
    {
      _id: '1', title: 'The Ivy Residence', location: 'Koramangala', price: 12000, capacity: 1, genderType: 'Men',
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    {
      _id: '2', title: 'Aura Studio', location: 'HSR Layout', price: 15000, capacity: 2, genderType: 'Co-living',
      images: ['https://images.unsplash.com/photo-1502672260266-1c1de2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    {
      _id: '3', title: 'The Maple House', location: 'Indiranagar', price: 8500, capacity: 3, genderType: 'Women',
      images: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    {
      _id: '4', title: 'Minimalist Enclave', location: 'Whitefield', price: 22000, capacity: 1, genderType: 'Co-living',
      images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 px-6 lg:px-12 pb-32">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-sand-300 pb-10"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-serif text-primary-900 mb-4">Residences</h1>
            <p className="text-text/70 font-sans font-light max-w-lg leading-relaxed">
              Our curated collection of properties, designed for those seeking comfort, security, and exceptional aesthetics.
            </p>
          </div>
          <div className="flex gap-6">
            <button className="font-sans text-xs uppercase tracking-widest text-text hover:text-terracotta-500 transition-colors">
              Filter by Area
            </button>
            <button className="font-sans text-xs uppercase tracking-widest text-text hover:text-terracotta-500 transition-colors">
              Sort by Price
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-16 h-px bg-primary-900 animate-pulse"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {displayRooms.map((room, index) => (
              <motion.div 
                key={room._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-sand-100">
                  <img 
                    src={room.images?.[0]} 
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.16,1,0.3,1]"
                  />
                  <div className="absolute top-4 left-4 bg-surface px-3 py-1 font-sans text-xs uppercase tracking-widest text-primary-900">
                    {room.genderType}
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif text-primary-900 mb-1">{room.title}</h3>
                    <p className="font-sans text-sm text-text/60 uppercase tracking-wider">{room.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-serif text-primary-900">₹{room.price}</p>
                    <p className="font-sans text-xs text-text/60 uppercase tracking-widest">Per Month</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-sand-200 flex justify-between items-center">
                  <p className="font-sans text-sm text-text/80">{room.capacity} Sharing / Fully Furnished</p>
                  <span className="font-sans text-xs uppercase tracking-widest text-terracotta-500 group-hover:mr-2 transition-all">
                    Discover ⟶
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rooms;
