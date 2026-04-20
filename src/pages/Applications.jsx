import React, { useState, useMemo } from 'react';
import { useApplications } from '../context/ApplicationContext';
import { useDebounce } from '../hooks/useDebounce';
import ApplicationCard from '../components/ApplicationCard';
import ApplicationTable from '../components/ApplicationTable';
import Select from '../components/ui/Select';
import { Search, LayoutGrid, List, Download } from 'lucide-react';
import { toast } from 'react-toastify';
import { fetchMockJobs } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const Applications = () => {
  const { applications, viewMode, setViewMode, bulkAddApplications } = useApplications();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [sortOption, setSortOption] = useState('appliedDate_desc');
  const [isImporting, setIsImporting] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const tabs = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

  const filteredAndSortedApps = useMemo(() => {
    return applications
      .filter((app) => {
        const matchesSearch = 
          app.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          app.role.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          (app.tags && app.tags.some(t => t.toLowerCase().includes(debouncedSearch.toLowerCase())));
        
        const matchesTab = activeTab === 'All' || app.status === activeTab;
        
        return matchesSearch && matchesTab;
      })
      .sort((a, b) => {
        if (sortOption === 'appliedDate_desc') {
          return new Date(b.appliedDate || 0) - new Date(a.appliedDate || 0);
        }
        if (sortOption === 'appliedDate_asc') {
          return new Date(a.appliedDate || 0) - new Date(b.appliedDate || 0);
        }
        if (sortOption === 'salary_desc') {
          return (Number(b.salary) || 0) - (Number(a.salary) || 0);
        }
        if (sortOption === 'company_asc') {
          return a.company.localeCompare(b.company);
        }
        return 0;
      });
  }, [applications, debouncedSearch, activeTab, sortOption]);

  const handleImport = async () => {
    try {
      setIsImporting(true);
      const mockJobs = await fetchMockJobs();
      bulkAddApplications(mockJobs);
      toast.success('Successfully imported mock jobs!');
    } catch (error) {
      toast.error('Failed to import mock jobs. Please try again.');
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm">
        <div className="relative flex-1 max-w-md w-full">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search roles, companies, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>
        
        <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap w-full lg:w-auto">
          <div className="w-full sm:w-48 shrink-0">
            <Select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="py-2.5"
              options={[
                { label: 'Date (Newest First)', value: 'appliedDate_desc' },
                { label: 'Date (Oldest First)', value: 'appliedDate_asc' },
                { label: 'Salary (High to Low)', value: 'salary_desc' },
                { label: 'Company (A-Z)', value: 'company_asc' },
              ]}
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
            <button 
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-lg transition-colors border border-slate-600 disabled:opacity-50" 
              onClick={handleImport} 
              disabled={isImporting}
              title="Import mock jobs"
            >
              <Download size={16} />
              <span className="text-sm hidden sm:block">{isImporting ? 'Importing...' : 'Import Jobs'}</span>
            </button>
            <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-slate-700 shrink-0">
              <button 
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'card' ? 'bg-slate-800 text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`} 
                onClick={() => setViewMode('card')}
                title="Card View"
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'table' ? 'bg-slate-800 text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`} 
                onClick={() => setViewMode('table')}
                title="Table View"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pill Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all shrink-0 ${activeTab === tab ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400 shadow-[inset_0_0_12px_rgba(99,102,241,0.1)]' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            <span className="bg-slate-900 px-2 py-0.5 rounded-full text-xs font-bold">
              {tab === 'All' 
                ? applications.length 
                : applications.filter(a => a.status === tab).length}
            </span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      {filteredAndSortedApps.length > 0 ? (
        viewMode === 'table' ? (
          <ApplicationTable applications={filteredAndSortedApps} />
        ) : (
          <motion.div className="flex flex-col gap-4 w-full" layout>
            <AnimatePresence mode='popLayout'>
              {filteredAndSortedApps.map((app) => (
                <motion.div
                  layout
                  key={app.id}
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ApplicationCard application={app} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center bg-slate-800 rounded-xl border border-slate-700 border-dashed w-full">
          <h3 className="text-lg font-bold text-slate-200 mb-2">No applications found</h3>
          <p className="text-slate-400 text-sm">Try adjusting your search or filters, or add a new job.</p>
        </div>
      )}
    </div>
  );
};

export default Applications;
