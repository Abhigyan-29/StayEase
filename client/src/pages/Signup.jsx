import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', role: 'tenant'
  });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-row-reverse">
      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-20 relative">
        <Link to="/" className="absolute top-8 right-8 lg:right-12 font-serif italic text-2xl text-primary-900">
          StayEase.
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm"
        >
          <h2 className="text-4xl font-serif text-primary-900 mb-2">Create Account</h2>
          <p className="font-sans text-sm text-text/60 mb-10">Join our exclusive collection of residents.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" placeholder="Jane Doe" required />
            </div>

            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="jane@example.com" required />
            </div>

            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">Phone Number</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+91 0000000000" required />
            </div>

            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" placeholder="••••••••" required />
            </div>

            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">I am a...</label>
              <div className="relative">
                <select name="role" value={formData.role} onChange={handleChange} className="input-field appearance-none bg-transparent">
                  <option value="tenant">Resident (Looking for a home)</option>
                  <option value="admin">Partner (Listing a property)</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none pr-4">
                  <svg className="w-4 h-4 text-primary-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full btn-primary mt-8">
              Register
            </button>
          </form>

          <div className="mt-10 text-center border-t border-sand-300 pt-8">
            <p className="font-sans text-sm text-text/60">
              Already a member? <Link to="/login" className="text-primary-900 font-semibold border-b border-primary-900 pb-0.5 hover:text-terracotta-500 hover:border-terracotta-500 transition-colors">Sign in here</Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Left Image Section */}
      <div className="hidden lg:block w-1/2 relative bg-sand-200">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Premium Architecture" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/10 mix-blend-multiply" />
      </div>
    </div>
  );
};

export default Signup;
