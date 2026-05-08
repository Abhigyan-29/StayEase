import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="absolute top-0 w-full z-50 py-6 px-8 lg:px-16 pointer-events-none">
      <div className="flex justify-between items-center pointer-events-auto">
        
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center"
        >
          <Link to="/" className="flex items-center">
            <span className="font-display italic text-2xl text-text tracking-tight hover:text-accent transition-colors">StayEase.</span>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="hidden md:flex items-center space-x-10"
        >
          <Link to="/rooms" className="text-text font-sans text-xs uppercase tracking-widest hover:text-accent transition-colors">
            Residences
          </Link>
          
          {user ? (
            <div className="flex items-center gap-8">
              <Link to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="text-text font-sans text-xs uppercase tracking-widest hover:text-accent transition-colors">
                Dashboard
              </Link>
              <div className="flex items-center gap-6 pl-8 border-l border-border">
                <span className="font-display italic text-text text-lg">{user.name.split(' ')[0]}</span>
                <button onClick={logout} className="text-text font-sans text-xs uppercase tracking-widest hover:text-accent transition-colors">
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-6 pl-8 border-l border-border">
              <Link to="/login" className="text-text font-sans text-xs uppercase tracking-widest hover:text-accent transition-colors">
                Sign In
              </Link>
              <Link to="/signup" className="bg-primary text-background px-5 py-2 rounded-lg font-sans text-xs uppercase tracking-widest font-semibold hover:bg-primary-dim transition-all">
                Register
              </Link>
            </div>
          )}
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-text focus:outline-none"
          >
            {isOpen ? <X className="w-8 h-8 font-light" /> : <Menu className="w-8 h-8 font-light" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border border-border absolute top-20 right-8 left-8 rounded-2xl overflow-hidden shadow-2xl pointer-events-auto"
          >
            <div className="px-6 py-8 flex flex-col space-y-6 text-center">
              <Link to="/rooms" className="text-2xl font-display text-text">
                Residences
              </Link>
              {user ? (
                <>
                  <Link to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="text-2xl font-display text-text">
                    Dashboard
                  </Link>
                  <div className="pt-6 border-t border-border">
                    <p className="font-sans text-sm text-muted uppercase tracking-widest mb-4">Account</p>
                    <button onClick={logout} className="text-2xl font-display text-accent">
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="pt-6 border-t border-border space-y-6 flex flex-col">
                  <Link to="/login" className="text-2xl font-display text-text">
                    Sign In
                  </Link>
                  <Link to="/signup" className="text-2xl font-display text-accent">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
