import React from 'react';
import { PackageOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EmptyState({ 
  title = "No Data Available", 
  description = "There is currently no data to display here. Try adjusting your filters.",
  icon: Icon = PackageOpen 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-12 text-center"
    >
      <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 rounded-full flex items-center justify-center mb-4 border border-slate-100 dark:border-slate-700">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
        {description}
      </p>
    </motion.div>
  );
}
