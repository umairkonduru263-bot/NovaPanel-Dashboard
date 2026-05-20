import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Slack, Trello, Figma, Mail, Link as LinkIcon, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export default function Integrations() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const [integrations, setIntegrations] = useState([
    { id: 1, name: 'GitHub', description: 'Link your repositories and track commits directly.', icon: Github, connected: true, color: 'text-slate-900 dark:text-white', bg: 'bg-slate-100 dark:bg-slate-700' },
    { id: 2, name: 'Slack', description: 'Send notifications and alerts to your Slack channels.', icon: Slack, connected: true, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/30' },
    { id: 3, name: 'Trello', description: 'Sync tasks and boards with your project management.', icon: Trello, connected: false, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/30' },
    { id: 4, name: 'Figma', description: 'Embed designs and track visual changes seamlessly.', icon: Figma, connected: false, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/30' },
    { id: 5, name: 'Mailchimp', description: 'Sync marketing lists and track email campaigns.', icon: Mail, connected: false, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/30' },
  ]);

  const toggleConnection = (id) => {
    setIntegrations(integrations.map(int => int.id === id ? { ...int, connected: !int.connected } : int));
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 dark:text-white">Integrations</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Connect your favorite tools and automate your workflow.</p>
      </div>

      <div className="bg-brand-50 border border-brand-100 dark:bg-brand-900/20 dark:border-brand-800 rounded-figma-lg p-4 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="text-sm font-semibold text-brand-800 dark:text-brand-300">API Access Available</h4>
          <p className="text-sm text-brand-600 dark:text-brand-400 mt-1">You can build custom integrations using our public API. Generate your access tokens in settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {integrations.map((integration) => (
          <motion.div 
            key={integration.id} 
            variants={itemVariants}
            className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm p-6 flex flex-col transition-all duration-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-figma-md flex items-center justify-center ${integration.bg}`}>
                <integration.icon className={`w-6 h-6 ${integration.color}`} />
              </div>
              <Badge variant={integration.connected ? 'success' : 'neutral'}>
                {integration.connected ? 'Connected' : 'Not Connected'}
              </Badge>
            </div>
            
            <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-2">{integration.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-1">
              {integration.description}
            </p>
            
            <Button 
              variant={integration.connected ? 'secondary' : 'primary'} 
              className="w-full"
              icon={integration.connected ? undefined : LinkIcon}
              onClick={() => toggleConnection(integration.id)}
            >
              {integration.connected ? 'Disconnect' : 'Connect Account'}
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
