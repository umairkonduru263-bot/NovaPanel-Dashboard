import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Briefcase, Calendar, Camera } from 'lucide-react';
import Button from '../components/common/Button';

export default function Profile() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Profile</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your personal information and preferences.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-brand-500 to-indigo-600 relative">
          <div className="absolute -bottom-12 left-8">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-800 p-1">
                <div className="w-full h-full rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-600 dark:text-brand-400 font-heading font-bold text-2xl border border-slate-200 dark:border-slate-700">
                  JD
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 bg-white dark:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-600 shadow-sm text-slate-500 hover:text-brand-500 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-16 pb-8 px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">Jane Doe</h2>
            <p className="text-slate-500 dark:text-slate-400">Senior Product Designer</p>
          </div>
          <Button variant="secondary">Edit Profile</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6">
            <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-4">About</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <User className="w-4 h-4 text-slate-400" />
                <span>Female</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <span>NovaPanel Inc.</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>jane@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Joined Oct 2023</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6">
            <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
              {[
                { title: 'Uploaded a new design document', time: '2 hours ago' },
                { title: 'Connected Figma integration', time: 'Yesterday' },
                { title: 'Updated profile settings', time: 'Oct 24, 2023' },
              ].map((activity, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-700 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{activity.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Need to import Activity
import { Activity } from 'lucide-react';
