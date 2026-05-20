import React from 'react';
import { motion } from 'framer-motion';

export default function Loader({ size = "md", color = "brand" }) {
  const sizes = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  };

  const colors = {
    brand: "border-brand-500",
    white: "border-white",
    slate: "border-slate-500"
  };

  return (
    <div className="flex items-center justify-center w-full h-full p-4">
      <motion.div
        className={`${sizes[size]} border-2 border-slate-200 dark:border-slate-700 rounded-full border-t-transparent dark:border-t-transparent ${colors[color]}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        style={{ borderTopColor: "transparent" }}
      />
    </div>
  );
}
