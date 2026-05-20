import React from 'react';
import { motion } from 'framer-motion';

export default function Tabs({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'history', label: 'History' },
    { id: 'reports', label: 'Reports' },
  ];

  return (
    <div className="flex items-center border-b border-slate-200 dark:border-slate-800 w-full mb-6 overflow-x-auto custom-scrollbar">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-3 -mb-[1px] font-sans text-sm font-medium transition-all duration-200 border-b-2 relative whitespace-nowrap ${
              isActive
                ? 'border-brand-500 text-brand-500 font-semibold dark:text-brand-400 dark:border-brand-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
