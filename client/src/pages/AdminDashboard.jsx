import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users, Home, DollarSign, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ rooms: 0, tenants: 0, complaints: 0, revenue: 0 });
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const roomsRes = await api.get('/rooms');
        const bookingsRes = await api.get('/bookings');
        const complaintsRes = await api.get('/complaints');
        
        setRooms(roomsRes.data);
        setStats({
          rooms: roomsRes.data.length,
          tenants: bookingsRes.data.filter(b => b.status === 'Approved').length,
          complaints: complaintsRes.data.filter(c => c.status === 'Pending').length,
          revenue: bookingsRes.data.filter(b => b.paymentStatus === 'Completed').reduce((acc, curr) => acc + curr.rentAmount, 0)
        });
      } catch (error) {
        console.error('Error fetching admin data', error);
      }
    };
    fetchAdminData();
  }, []);

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <motion.div whileHover={{ y: -5 }} className="card p-6 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${color}`}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard icon={Home} label="Total Rooms" value={stats.rooms} color="bg-blue-500" />
          <StatCard icon={Users} label="Active Tenants" value={stats.tenants} color="bg-emerald-500" />
          <StatCard icon={AlertTriangle} label="Pending Complaints" value={stats.complaints} color="bg-amber-500" />
          <StatCard icon={DollarSign} label="Total Revenue" value={`₹${stats.revenue.toLocaleString()}`} color="bg-purple-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold dark:text-white">Room Management</h2>
              <button className="btn-primary py-2 px-4 text-sm">+ Add Room</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                    <th className="pb-3 font-medium">Room No.</th>
                    <th className="pb-3 font-medium">Capacity</th>
                    <th className="pb-3 font-medium">Available</th>
                    <th className="pb-3 font-medium">Price</th>
                    <th className="pb-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.slice(0, 5).map(room => (
                    <tr key={room._id} className="border-b border-slate-100 dark:border-slate-800 last:border-0">
                      <td className="py-4 font-medium dark:text-white">{room.roomNumber}</td>
                      <td className="py-4 text-slate-600 dark:text-slate-300">{room.capacity}</td>
                      <td className="py-4 text-slate-600 dark:text-slate-300">
                        <span className={`px-2 py-1 rounded-full text-xs ${room.availableBeds > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {room.availableBeds} beds
                        </span>
                      </td>
                      <td className="py-4 text-slate-600 dark:text-slate-300">₹{room.price}</td>
                      <td className="py-4">
                        <button className="text-primary-600 hover:underline text-sm">Edit</button>
                      </td>
                    </tr>
                  ))}
                  {rooms.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-4 text-center text-slate-500">No rooms found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-6 dark:text-white">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left flex items-center justify-between">
                <span>Manage Tenants</span>
                <Users className="w-4 h-4 text-slate-400" />
              </button>
              <button className="w-full btn-secondary text-left flex items-center justify-between">
                <span>Review Complaints</span>
                <AlertTriangle className="w-4 h-4 text-slate-400" />
              </button>
              <button className="w-full btn-secondary text-left flex items-center justify-between">
                <span>Post Notice</span>
                <Home className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
