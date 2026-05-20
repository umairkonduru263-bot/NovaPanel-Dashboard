import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, Moon, Sun, Search, User, Settings, LogOut, LogIn, X, Mail, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../common/SearchBar';
import Button from '../common/Button';

export default function Header({ toggleSidebar, theme, toggleTheme }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Mock auth state
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [email, setEmail] = useState('jane@example.com');
  const [password, setPassword] = useState('password123');
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignIn = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setShowSignInModal(false);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setShowProfile(false);
    navigate('/dashboard');
  };

  return (
    <>
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 lg:hidden focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-md"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden sm:block w-64">
            <SearchBar />
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <button className="sm:hidden p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
            <Search className="w-5 h-5" />
          </button>
          
          <button 
            onClick={toggleTheme}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {isAuthenticated && (
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                className="relative p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-figma-lg shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                      <button className="text-xs text-brand-500 dark:text-brand-400 hover:underline">Mark all as read</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
                          <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">New user registered</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Jane Smith just joined the platform.</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">2 minutes ago</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-slate-100 dark:border-slate-700">
                      <button className="text-sm text-brand-500 dark:text-brand-400 font-medium hover:underline">View All</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block"></div>

          {isAuthenticated ? (
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                className="flex items-center gap-2 focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/50 border border-brand-200 dark:border-brand-700 flex items-center justify-center text-brand-600 dark:text-brand-400 font-semibold text-sm">
                  JD
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-none mb-1">Jane Doe</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-none">Admin</p>
                </div>
              </button>

              <AnimatePresence>
                {showProfile && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-figma-lg shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">Jane Doe</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">jane@example.com</p>
                    </div>
                    <div className="py-2">
                      <button 
                        onClick={() => { navigate('/profile'); setShowProfile(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
                      >
                        <User className="w-4 h-4" /> Profile
                      </button>
                      <button 
                        onClick={() => { navigate('/settings'); setShowProfile(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
                      >
                        <Settings className="w-4 h-4" /> Settings
                      </button>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-700 py-2">
                      <button 
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Button 
              variant="primary" 
              size="sm" 
              icon={LogIn} 
              onClick={() => setShowSignInModal(true)}
            >
              Sign In
            </Button>
          )}
        </div>
      </header>

      {/* Sign In Modal */}
      <AnimatePresence>
        {showSignInModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSignInModal(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
            />
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                className="bg-white dark:bg-slate-800 rounded-figma-lg shadow-xl w-full max-w-md overflow-hidden pointer-events-auto border border-slate-100 dark:border-slate-700"
              >
                <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700">
                  <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">
                    Sign In to NovaPanel
                  </h3>
                  <button
                    onClick={() => setShowSignInModal(false)}
                    className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 dark:hover:text-slate-300 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6">
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Email Address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-figma-md leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Password</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-figma-md leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                    <div className="pt-2">
                      <Button type="submit" variant="primary" className="w-full">
                        Sign In
                      </Button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
