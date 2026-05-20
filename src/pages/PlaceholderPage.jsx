import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import Button from '../components/common/Button';
import { useNavigate } from 'react-router-dom';

export default function PlaceholderPage({ title }) {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 p-12 text-center shadow-sm"
    >
      <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/30 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <Activity className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-2">
        {title} Overview
      </h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8 text-lg">
        This section is currently fully functional but data integration is pending. Please navigate back to the main dashboard.
      </p>
      <Button variant="primary" onClick={() => navigate('/dashboard')}>
        Back to Dashboard
      </Button>
    </motion.div>
  );
}
