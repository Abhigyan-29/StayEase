import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { CreditCard, AlertCircle, Calendar, MessageSquare, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, complaintsRes] = await Promise.all([
          api.get('/bookings/mybookings'),
          api.get('/complaints/mycomplaints')
        ]);
        setBookings(bookingsRes.data);
        setComplaints(complaintsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, {user.name}</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Here is your stay overview.</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xl font-bold uppercase">
            {user.name.charAt(0)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-2">
            {[
              { id: 'overview', label: 'Overview', icon: Calendar },
              { id: 'payments', label: 'Payments', icon: CreditCard },
              { id: 'complaints', label: 'Complaints', icon: AlertCircle },
              { id: 'food', label: 'Food Menu', icon: Utensils },
              { id: 'notices', label: 'Notices', icon: MessageSquare },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400 font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-6"
            >
              {activeTab === 'overview' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6 dark:text-white">Your Bookings</h2>
                  {bookings.length > 0 ? (
                    <div className="space-y-4">
                      {bookings.map(booking => (
                        <div key={booking._id} className="border border-slate-200 dark:border-slate-700 p-4 rounded-xl flex justify-between items-center bg-white dark:bg-slate-800">
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">Room: {booking.roomId?.roomNumber || 'Unknown'}</p>
                            <p className="text-sm text-slate-500">Check-in: {new Date(booking.checkInDate).toLocaleDateString()}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'Approved' ? 'bg-green-100 text-green-700' :
                            booking.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500">
                      <p>You don't have any bookings yet.</p>
                      <button className="mt-4 btn-primary" onClick={() => window.location.href='/rooms'}>Find a Room</button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'complaints' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold dark:text-white">Your Complaints</h2>
                    <button className="btn-primary py-2 px-4 text-sm">+ New Complaint</button>
                  </div>
                  {complaints.length > 0 ? (
                    <div className="space-y-4">
                      {complaints.map(complaint => (
                        <div key={complaint._id} className="border border-slate-200 dark:border-slate-700 p-4 rounded-xl bg-white dark:bg-slate-800">
                          <h3 className="font-semibold dark:text-white">{complaint.title}</h3>
                          <p className="text-sm text-slate-500 mt-1">{complaint.description}</p>
                          <div className="mt-3 flex gap-2">
                            <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">Status: {complaint.status}</span>
                            <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">Priority: {complaint.priority}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500">
                      <p>No complaints filed. Everything is running smoothly!</p>
                    </div>
                  )}
                </div>
              )}
              
              {/* Other tabs omitted for brevity but would follow the same pattern */}
              {['payments', 'food', 'notices'].includes(activeTab) && (
                <div className="text-center py-12 text-slate-500">
                  <p>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} feature coming soon.</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
