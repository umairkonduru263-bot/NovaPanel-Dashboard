import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, MousePointerClick, Smartphone, Globe } from 'lucide-react';
import Card from '../components/common/Card';
import AnalyticsCard from '../components/dashboard/AnalyticsCard';

const trafficData = [
  { name: 'Mon', value: 2100 }, { name: 'Tue', value: 3200 }, { name: 'Wed', value: 2800 },
  { name: 'Thu', value: 4100 }, { name: 'Fri', value: 3900 }, { name: 'Sat', value: 5000 },
  { name: 'Sun', value: 4800 },
];

const engagementData = [
  { name: 'Week 1', value: 120 }, { name: 'Week 2', value: 180 }, 
  { name: 'Week 3', value: 240 }, { name: 'Week 4', value: 300 },
];

const deviceData = [
  { name: 'Desktop', value: 65 }, { name: 'Mobile', value: 25 }, { name: 'Tablet', value: 10 },
];

export default function Analytics() {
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
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Detailed performance and engagement metrics.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <motion.div variants={itemVariants}>
          <Card title="Avg. Sessions" value="2.4m" change={8.1} changeType="positive" icon={TrendingUp} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Click Rate" value="14.2%" change={2.4} changeType="positive" icon={MousePointerClick} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Mobile Users" value="68%" change={1.2} changeType="negative" icon={Smartphone} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Global Reach" value="124" change={12.0} changeType="positive" icon={Globe} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants}>
          <AnalyticsCard title="Traffic Overview" type="area" data={trafficData} colors={['#8b5cf6']} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <AnalyticsCard title="User Engagement (Minutes)" type="bar" data={engagementData} colors={['#10b981']} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <AnalyticsCard title="Device Breakdown" type="pie" data={deviceData} colors={['#3b82f6', '#f43f5e', '#f59e0b']} />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6">
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-4">Monthly Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700">
                  <th className="py-3 text-sm font-semibold text-slate-500">Month</th>
                  <th className="py-3 text-sm font-semibold text-slate-500">Visitors</th>
                  <th className="py-3 text-sm font-semibold text-slate-500">Bounce Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                <tr><td className="py-3 text-sm">January</td><td className="py-3 text-sm">45,230</td><td className="py-3 text-sm">42%</td></tr>
                <tr><td className="py-3 text-sm">February</td><td className="py-3 text-sm">52,100</td><td className="py-3 text-sm">38%</td></tr>
                <tr><td className="py-3 text-sm">March</td><td className="py-3 text-sm">61,400</td><td className="py-3 text-sm">35%</td></tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
