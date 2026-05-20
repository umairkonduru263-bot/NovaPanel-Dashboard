import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, Settings, BarChart2, PieChart, Layers, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SidebarItem from './SidebarItem';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
  { icon: BarChart2, label: 'Analytics', path: '/analytics' },
  { icon: ShoppingCart, label: 'E-Commerce', path: '/ecommerce' },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: PieChart, label: 'Reports', path: '/reports' },
  { icon: Layers, label: 'Integrations', path: '/integrations' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-xl lg:shadow-none flex flex-col transition-colors duration-200
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} 
          lg:static lg:flex-shrink-0 lg:w-64`}
        initial={false}
        animate={{ x: isOpen || window.innerWidth >= 1024 ? 0 : '-100%' }}
        transition={{ type: "spring", bounce: 0, duration: 0.3 }}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-figma-md flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-slate-900 dark:text-white tracking-tight">NovaPanel</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <div className="mb-6">
            <p className="px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Main Menu</p>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <SidebarItem key={item.path} item={item} />
              ))}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <NavLink
            to="/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-figma-md font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200 transition-all duration-200"
          >
            <Settings className="w-5 h-5 text-slate-400" />
            Settings
          </NavLink>
        </div>
      </motion.aside>
    </>
  );
}
