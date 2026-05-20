import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, TrendingUp, BarChart2 } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import AnalyticsCard from '../components/dashboard/AnalyticsCard';

const performanceData = [
  { name: 'Week 1', value: 4000 }, { name: 'Week 2', value: 3000 }, 
  { name: 'Week 3', value: 5000 }, { name: 'Week 4', value: 7000 },
];

export default function Reports() {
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Generate and download performance summaries.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon={Download}>Export CSV</Button>
          <Button variant="primary" icon={FileText}>Create Custom Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <motion.div variants={itemVariants}>
          <Card title="Total Reports Generated" value="128" change={4.2} changeType="positive" icon={FileText} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Scheduled Reports" value="12" change={0} changeType="neutral" icon={BarChart2} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Average Processing Time" value="1.2s" change={10.5} changeType="positive" icon={TrendingUp} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Storage Used" value="1.4 GB" change={2.1} changeType="negative" icon={Download} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6">
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-4">Monthly Report Archives</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700">
                  <th className="py-3 px-4 text-sm font-semibold text-slate-500">Report Name</th>
                  <th className="py-3 px-4 text-sm font-semibold text-slate-500">Date Generated</th>
                  <th className="py-3 px-4 text-sm font-semibold text-slate-500">Size</th>
                  <th className="py-3 px-4 text-sm font-semibold text-slate-500 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                {[
                  { name: 'Q3 Financial Summary', date: 'Oct 01, 2023', size: '2.4 MB' },
                  { name: 'User Growth October', date: 'Nov 01, 2023', size: '1.1 MB' },
                  { name: 'Annual Performance Review', date: 'Dec 01, 2023', size: '5.6 MB' },
                ].map((report, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-200">{report.name}</td>
                    <td className="py-3 px-4 text-sm text-slate-500 dark:text-slate-400">{report.date}</td>
                    <td className="py-3 px-4 text-sm text-slate-500 dark:text-slate-400">{report.size}</td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="sm" icon={Download}>Download</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <AnalyticsCard title="Report Request Volume" type="line" data={performanceData} colors={['#f59e0b']} />
        </motion.div>
      </div>
    </motion.div>
  );
}
