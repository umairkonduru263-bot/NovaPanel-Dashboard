import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, Activity, CreditCard, ArrowUpRight } from 'lucide-react';
import Card from '../components/common/Card';
import Tabs from '../components/dashboard/Tabs';
import AnalyticsCard from '../components/dashboard/AnalyticsCard';
import DataTable from '../components/dashboard/DataTable';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';

// Mock Data
const revenueData = [
  { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 }, { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 }, { name: 'May', value: 6000 }, { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const usersData = [
  { name: 'Mon', value: 120 }, { name: 'Tue', value: 200 }, { name: 'Wed', value: 150 },
  { name: 'Thu', value: 250 }, { name: 'Fri', value: 180 }, { name: 'Sat', value: 300 },
  { name: 'Sun', value: 280 },
];

const sourceData = [
  { name: 'Direct', value: 400 }, { name: 'Organic', value: 300 },
  { name: 'Referral', value: 200 }, { name: 'Social', value: 100 },
];

const transactions = [
  { id: 1, name: 'Alice Freeman', email: 'alice@example.com', date: '2023-10-24', amount: 1250.00, status: 'Completed' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', date: '2023-10-23', amount: 850.50, status: 'Pending' },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', date: '2023-10-22', amount: 340.00, status: 'Completed' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', date: '2023-10-21', amount: 2100.00, status: 'Failed' },
  { id: 5, name: 'Evan Wright', email: 'evan@example.com', date: '2023-10-20', amount: 500.00, status: 'Completed' },
];

export default function DashboardOverview() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setIsModalOpen(true)}>Generate Report</Button>
          <Button variant="primary" icon={ArrowUpRight}>New Campaign</Button>
        </div>
      </div>

      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'overview' && (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <motion.div variants={itemVariants}>
              <Card title="Total Revenue" value="$54,239" change={12.5} changeType="positive" icon={DollarSign} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card title="Active Users" value="2,405" change={5.2} changeType="positive" icon={Users} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card title="Sales" value="1,234" change={2.1} changeType="negative" icon={CreditCard} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card title="Bounce Rate" value="24.5%" change={1.4} changeType="negative" icon={Activity} />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <AnalyticsCard title="Revenue Overview" type="area" data={revenueData} colors={['#0ea5e9']} />
            </motion.div>
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <AnalyticsCard title="Traffic Sources" type="pie" data={sourceData} colors={['#0ea5e9', '#6366f1', '#f43f5e', '#10b981']} />
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <motion.div variants={itemVariants} className="lg:col-span-1">
              <AnalyticsCard title="Weekly Users" type="bar" data={usersData} colors={['#6366f1']} />
            </motion.div>
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <DataTable data={transactions} />
            </motion.div>
          </div>
        </motion.div>
      )}

      {activeTab !== 'overview' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 p-12 text-center shadow-sm"
        >
          <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/30 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-heading font-semibold text-slate-900 dark:text-white mb-2">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Content
          </h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
            This section is currently under development. Please check back later for detailed {activeTab} insights.
          </p>
          <Button variant="secondary" onClick={() => setActiveTab('overview')}>Back to Overview</Button>
        </motion.div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Generate Report">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Select the date range and format for your report. The file will be downloaded to your device automatically.
          </p>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Date Range</label>
              <select className="w-full pl-3 pr-10 py-2 text-base border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
                <option>Last Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Format</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" value="pdf" className="text-brand-500 focus:ring-brand-500 dark:bg-slate-800" defaultChecked />
                  <span className="text-sm text-slate-700 dark:text-slate-300">PDF</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" value="csv" className="text-brand-500 focus:ring-brand-500 dark:bg-slate-800" />
                  <span className="text-sm text-slate-700 dark:text-slate-300">CSV</span>
                </label>
              </div>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-700">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>Download</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
