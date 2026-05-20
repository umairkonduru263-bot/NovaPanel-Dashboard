import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MoreHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, 
  Search, FileX, Download, Eye, FileText, CheckCircle, Trash2 
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import Modal from '../common/Modal';

export default function DataTable({ data }) {
  const [tableData, setTableData] = useState(data);
  const [sortField, setSortField] = useState('customer');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const itemsPerPage = 5;

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync state if props change
  useEffect(() => {
    setTableData(data);
  }, [data]);

  // Handle Sort Toggle
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // 1. Search Functionality
  const filteredData = tableData.filter((item) => {
    const customer = item.customer || '';
    const email = item.email || '';
    return (
      customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
      email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // 3. Sorting Functionality
  const sortedData = [...filteredData].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (sortField === 'amount') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    if (sortField === 'date') {
      return sortDirection === 'asc' 
        ? new Date(aValue) - new Date(bValue) 
        : new Date(bValue) - new Date(aValue);
    }
    
    // Default string comparison
    const aString = String(aValue).toLowerCase();
    const bString = String(bValue).toLowerCase();
    
    if (aString < bString) return sortDirection === 'asc' ? -1 : 1;
    if (aString > bString) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // 5. Pagination
  const totalPages = Math.ceil(sortedData.length / itemsPerPage) || 1;
  // Ensure we don't end up on an empty page if data gets deleted
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [sortedData.length, totalPages, currentPage]);

  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Reset to page 1 if search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // 2. Export Button Functionality (CSV)
  const handleExportCSV = () => {
    const headers = ['ID', 'Customer Name', 'Email', 'Date', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...sortedData.map(item => [
        item.id,
        `"${item.customer}"`,
        `"${item.email}"`,
        item.date,
        item.amount,
        item.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'transactions_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 4. Action Menu Handlers
  const handleViewDetails = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
    setActiveDropdown(null);
  };

  const handleDownloadInvoice = (transaction) => {
    const invoiceContent = `
INVOICE
-----------------------------
Transaction ID: ${transaction.id}
Date: ${transaction.date}

Billed To:
${transaction.customer}
${transaction.email}

Amount Due: $${transaction.amount.toFixed(2)}
Status: ${transaction.status.toUpperCase()}
-----------------------------
Thank you for your business!
    `;
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_${transaction.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setActiveDropdown(null);
  };

  const handleMarkCompleted = (id) => {
    setTableData(prev => prev.map(item => 
      item.id === id ? { ...item, status: 'Completed' } : item
    ));
    setActiveDropdown(null);
  };

  const handleDelete = (id) => {
    setTableData(prev => prev.filter(item => item.id !== id));
    setActiveDropdown(null);
  };

  // Render Sort Icon
  const renderSortIcon = (field) => {
    return (
      <ArrowUpDown className={`w-3 h-3 transition-colors ${sortField === field ? 'text-brand-500 dark:text-brand-400' : 'text-slate-400'}`} />
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-figma-lg border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col w-full h-full">
      <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
        
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full sm:w-64 pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-figma-md leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-colors duration-200"
              placeholder="Search customers..."
            />
          </div>
          <Button variant="secondary" size="sm" className="w-full sm:w-auto" icon={Download} onClick={handleExportCSV}>
            Export
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto min-h-[300px]">
        {paginatedData.length > 0 ? (
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <button className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300" onClick={() => handleSort('customer')}>
                    Customer {renderSortIcon('customer')}
                  </button>
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <button className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300" onClick={() => handleSort('date')}>
                    Date {renderSortIcon('date')}
                  </button>
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <button className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300" onClick={() => handleSort('amount')}>
                    Amount {renderSortIcon('amount')}
                  </button>
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <button className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300" onClick={() => handleSort('status')}>
                    Status {renderSortIcon('status')}
                  </button>
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {paginatedData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-150 group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center font-semibold text-xs border border-brand-200 dark:border-brand-800">
                        {item.customer.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{item.customer}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300">{item.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-200">${item.amount.toFixed(2)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={item.status === 'Completed' ? 'success' : item.status === 'Pending' ? 'warning' : 'danger'}>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right relative">
                    <button 
                      onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === item.id && (
                        <motion.div
                          ref={dropdownRef}
                          initial={{ opacity: 0, scale: 0.95, y: 5 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 5 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-6 mt-1 w-48 bg-white dark:bg-slate-800 rounded-figma-md shadow-lg border border-slate-100 dark:border-slate-700 py-1 z-20 text-left overflow-hidden"
                        >
                          <button onClick={() => handleViewDetails(item)} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2">
                            <Eye className="w-4 h-4 text-slate-400" /> View Details
                          </button>
                          <button onClick={() => handleDownloadInvoice(item)} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-400" /> Download Invoice
                          </button>
                          {item.status !== 'Completed' && (
                            <button onClick={() => handleMarkCompleted(item.id)} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-brand-500" /> Mark as Completed
                            </button>
                          )}
                          <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                          <button onClick={() => handleDelete(item.id)} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center gap-2">
                            <Trash2 className="w-4 h-4" /> Delete Transaction
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState 
            title="No transactions found" 
            description={searchQuery ? `We couldn't find any results matching "${searchQuery}". Please try another search term.` : "There are currently no transactions available in the database."}
            icon={FileX}
          />
        )}
      </div>
      
      <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 dark:text-slate-400 gap-4 mt-auto">
        <span>
          Showing {sortedData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} entries
        </span>
        <div className="flex gap-1">
          <Button 
            variant="ghost" 
            size="sm" 
            className="px-2" 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <div className="flex items-center justify-center px-3 font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 rounded-md border border-slate-200 dark:border-slate-700">
            Page {currentPage} of {totalPages}
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="px-2" 
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Transaction Details Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Transaction Details">
        {selectedTransaction && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Transaction ID</h4>
                <p className="text-slate-500 dark:text-slate-400 font-mono">#{selectedTransaction.id.toString().padStart(6, '0')}</p>
              </div>
              <Badge variant={selectedTransaction.status === 'Completed' ? 'success' : selectedTransaction.status === 'Pending' ? 'warning' : 'danger'}>
                {selectedTransaction.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Customer</h4>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTransaction.customer}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedTransaction.email}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Date</h4>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTransaction.date}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Amount</h4>
                <p className="text-lg font-bold text-slate-900 dark:text-white">${selectedTransaction.amount.toFixed(2)}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Payment Method</h4>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Credit Card ending in 4242</p>
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Close</Button>
              <Button variant="primary" icon={FileText} onClick={() => handleDownloadInvoice(selectedTransaction)}>
                Download Invoice
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
