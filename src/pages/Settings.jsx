import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Bell, Shield, Globe, Palette } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import Button from '../components/common/Button';

export default function Settings() {
  const { theme, toggleTheme } = useOutletContext();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [language, setLanguage] = useState('en');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account preferences and configurations.</p>
      </div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
          <Palette className="w-5 h-5 text-slate-400" />
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">Appearance</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle between light and dark theme for the entire dashboard.</p>
            </div>
            <button 
              onClick={toggleTheme}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${theme === 'dark' ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
          <Bell className="w-5 h-5 text-slate-400" />
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">Notifications</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Push Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts on your device for account activity.</p>
            </div>
            <button 
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${notificationsEnabled ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationsEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Marketing Emails</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Receive occasional emails about new features and updates.</p>
            </div>
            <button 
              onClick={() => setMarketingEnabled(!marketingEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${marketingEnabled ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${marketingEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
          <Shield className="w-5 h-5 text-slate-400" />
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">Privacy & Security</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Public Profile</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Make your profile visible to other users on the platform.</p>
            </div>
            <button 
              onClick={() => setPublicProfile(!publicProfile)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${publicProfile ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${publicProfile ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
            <Button variant="secondary" className="text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-900/20">Change Password</Button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
          <Globe className="w-5 h-5 text-slate-400" />
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">Preferences</h3>
        </div>
        <div className="p-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Language</label>
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full sm:w-64 pl-3 pr-10 py-2 text-base border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border"
            >
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="flex justify-end gap-4 mt-8">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary" icon={Save}>Save Settings</Button>
      </motion.div>
    </motion.div>
  );
}
