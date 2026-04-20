import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { ToastContainer } from 'react-toastify';
import { Plus, BellRing, X } from 'lucide-react';
import { useApplications } from '../context/ApplicationContext';
import 'react-toastify/dist/ReactToastify.css';

const Layout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showReminders, setShowReminders] = useState(true);
  const { upcomingReminders } = useApplications();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-900 text-slate-200 font-sans">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
      />
      <div className="flex flex-col flex-1 min-w-0 overflow-y-auto relative">
        <Header />
        
        {upcomingReminders.length > 0 && showReminders && (
          <div className="flex items-center justify-between px-6 py-3 bg-indigo-500/20 text-indigo-300 border-b border-indigo-500/30">
            <div className="flex items-center gap-3 font-medium">
              <BellRing size={18} className="animate-pulse" />
              <span>You have {upcomingReminders.length} interview(s) coming up in the next 48 hours!</span>
            </div>
            <button className="p-1 hover:bg-indigo-500/30 rounded-md transition-colors" onClick={() => setShowReminders(false)}>
              <X size={18} />
            </button>
          </div>
        )}

        <main className="flex-1 w-full max-w-350 mx-auto p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <button 
        className="fixed bottom-6 right-6 p-4 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 transition-all hover:scale-105"
        onClick={() => navigate('/applications/new')} 
        title="Add Application"
      >
        <Plus size={24} />
      </button>

      <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Layout;
