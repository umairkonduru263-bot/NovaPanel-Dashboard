import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, CreditCard, Box, TrendingUp } from 'lucide-react';
import Card from '../components/common/Card';
import AnalyticsCard from '../components/dashboard/AnalyticsCard';

const salesData = [
  { name: 'Jan', value: 12000 }, { name: 'Feb', value: 18000 }, { name: 'Mar', value: 15000 },
  { name: 'Apr', value: 22000 }, { name: 'May', value: 28000 }, { name: 'Jun', value: 26000 },
];

export default function Ecommerce() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">E-Commerce</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your store, products, and sales.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <motion.div variants={itemVariants}>
          <Card title="Total Orders" value="1,245" change={5.4} changeType="positive" icon={ShoppingBag} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Avg. Order Value" value="$84.00" change={2.1} changeType="positive" icon={CreditCard} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Products Sold" value="4,320" change={1.2} changeType="negative" icon={Box} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Conversion Rate" value="3.8%" change={0.8} changeType="positive" icon={TrendingUp} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <AnalyticsCard title="Sales Growth" type="area" data={salesData} colors={['#f43f5e']} />
        </motion.div>
        
        <motion.div variants={itemVariants} className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6 flex flex-col">
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-4">Top Products</h3>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="space-y-4">
              {[
                { name: 'Wireless Headphones', price: '$129.00', sales: 432 },
                { name: 'Mechanical Keyboard', price: '$149.00', sales: 312 },
                { name: 'USB-C Hub', price: '$45.00', sales: 284 },
                { name: 'Ergonomic Mouse', price: '$79.00', sales: 215 },
                { name: 'Laptop Stand', price: '$35.00', sales: 198 }
              ].map((product, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors border border-transparent dark:border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded flex items-center justify-center">
                      <Box className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{product.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{product.sales} sales</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{product.price}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
