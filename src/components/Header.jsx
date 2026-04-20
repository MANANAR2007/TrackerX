import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const { applications } = useApplications();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return 'Dashboard';
    if (path.includes('/applications/new')) return 'Add Application';
    if (path.includes('/applications/')) return 'Edit Application';
    if (path.includes('/applications')) return 'Applications';
    if (path.includes('/analytics')) return 'Analytics';
    if (path.includes('/bookmarks')) return 'Saved Jobs';
    return '';
  };

  const activeInterviews = applications.filter(a => a.status === 'Interview').length;

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 shrink-0">
      <div>
        <h2 className="text-2xl font-bold text-slate-200">{getPageTitle()}</h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 border-r border-slate-700 pr-3">
            <span className="text-sm text-slate-400 font-medium">Active:</span>
            <span className="font-semibold text-slate-200">{applications.length}</span>
          </div>
          <div className="flex items-center gap-2 pl-1">
            <span className="text-sm text-slate-400 font-medium">Interviews:</span>
            <span className="font-semibold text-indigo-400">{activeInterviews}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
