import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, PlusCircle, PieChart, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Applications', icon: Briefcase, path: '/applications' },
    { name: 'Add New', icon: PlusCircle, path: '/applications/new' },
    { name: 'Analytics', icon: PieChart, path: '/analytics' },
    { name: 'Saved', icon: Bookmark, path: '/bookmarks' },
  ];

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-56'} flex flex-col bg-slate-900 border-r border-slate-800 transition-all duration-300 relative z-20`}>
      <div className="flex items-center h-16 px-4 border-b border-slate-800">
        <div className={`flex items-center gap-3 overflow-hidden ${isCollapsed ? 'mx-auto' : ''}`}>
          <Briefcase size={28} className="text-indigo-400 shrink-0" />
          {!isCollapsed && <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap">TrackrX</span>}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-5 px-3 flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all ${isActive ? 'bg-indigo-500/10 text-indigo-400 shadow-[inset_-3px_0_0_0_rgb(99,102,241)]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
              title={isCollapsed ? item.name : ''}
            >
              <Icon size={20} className={`${isCollapsed ? 'mx-auto shrink-0' : 'shrink-0'}`} />
              {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={toggleSidebar} 
          className="flex items-center gap-3 w-full p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors justify-center"
        >
          {isCollapsed ? (
             <ChevronRight size={20} className="shrink-0" />
          ) : (
            <>
              <ChevronLeft size={20} className="shrink-0" />
              <span className="font-medium whitespace-nowrap hidden sm:block">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
