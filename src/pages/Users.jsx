import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users as UsersIcon, UserPlus, UserCheck, Shield } from 'lucide-react';
import Card from '../components/common/Card';
import AnalyticsCard from '../components/dashboard/AnalyticsCard';
import DataTable from '../components/dashboard/DataTable';

const userGrowthData = [
  { name: 'Jan', value: 100 }, { name: 'Feb', value: 250 }, { name: 'Mar', value: 400 },
  { name: 'Apr', value: 600 }, { name: 'May', value: 900 }, { name: 'Jun', value: 1400 },
];

const mockUsers = [
  { id: 1, customer: 'Alice Freeman', email: 'alice@example.com', date: '2023-10-24', amount: 0, status: 'Completed' },
  { id: 2, customer: 'Bob Smith', email: 'bob@example.com', date: '2023-10-23', amount: 0, status: 'Pending' },
  { id: 3, customer: 'Charlie Davis', email: 'charlie@example.com', date: '2023-10-22', amount: 0, status: 'Completed' },
  { id: 4, customer: 'Diana Prince', email: 'diana@example.com', date: '2023-10-21', amount: 0, status: 'Failed' },
  { id: 5, customer: 'Evan Wright', email: 'evan@example.com', date: '2023-10-20', amount: 0, status: 'Completed' },
  { id: 6, customer: 'Fiona Gallagher', email: 'fiona@example.com', date: '2023-10-19', amount: 0, status: 'Pending' },
  { id: 7, customer: 'George Halpert', email: 'george@example.com', date: '2023-10-18', amount: 0, status: 'Completed' },
];

export default function Users() {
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
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Users Directory</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage platform users, roles, and access.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <motion.div variants={itemVariants}>
          <Card title="Total Users" value="14,245" change={12.4} changeType="positive" icon={UsersIcon} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="New Signups" value="842" change={5.1} changeType="positive" icon={UserPlus} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Active Users" value="8,920" change={2.2} changeType="positive" icon={UserCheck} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card title="Admins" value="24" change={0} changeType="positive" icon={Shield} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <AnalyticsCard title="User Growth" type="line" data={userGrowthData} colors={['#0ea5e9']} />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-2">
          {/* Reusing DataTable to render the user list with search functionality */}
          <DataTable data={mockUsers} />
        </motion.div>
      </div>
    </motion.div>
  );
}
