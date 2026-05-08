import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-20 relative">
        <Link to="/" className="absolute top-8 left-8 lg:left-12 font-serif italic text-2xl text-primary-900">
          StayEase.
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm"
        >
          <h2 className="text-4xl font-serif text-primary-900 mb-2">Welcome Back</h2>
          <p className="font-sans text-sm text-text/60 mb-12">Sign in to access your dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block font-sans text-xs uppercase tracking-widest text-primary-900 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block font-sans text-xs uppercase tracking-widest text-primary-900">Password</label>
                <a href="#" className="font-sans text-xs uppercase tracking-widest text-text/50 hover:text-terracotta-500 transition-colors">Forgot?</a>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary mt-4">
              Sign In
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="font-sans text-sm text-text/60">
              New to StayEase? <Link to="/signup" className="text-primary-900 font-semibold border-b border-primary-900 pb-0.5 hover:text-terracotta-500 hover:border-terracotta-500 transition-colors">Create an account</Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Image Section */}
      <div className="hidden lg:block w-1/2 relative bg-sand-200">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Elegant interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/10 mix-blend-multiply" />
      </div>
    </div>
  );
};

export default Login;
