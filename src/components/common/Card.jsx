import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ title, value, change, changeType, icon: Icon }) {
  const isPositive = changeType === 'positive';

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-slate-800 p-6 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md dark:hover:shadow-slate-900/50"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 font-sans">{title}</span>
        {Icon && (
          <div className="p-2 bg-brand-50 dark:bg-brand-900/20 rounded-figma-md text-brand-500 dark:text-brand-400">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading tracking-tight">
          {value}
        </h3>
        <div className="flex items-center gap-1.5 mt-2">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            isPositive ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
          }`}>
            {isPositive ? '+' : '-'}{Math.abs(change)}%
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-sans">vs last month</span>
        </div>
      </div>
    </motion.div>
  );
}
