import React from 'react';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useApplications } from '../context/ApplicationContext';
import { Bookmark, Edit, Trash2 } from 'lucide-react';
import Badge from './ui/Badge';

const ApplicationTable = ({ applications }) => {
  const { toggleBookmark, deleteApplication } = useApplications();
  const navigate = useNavigate();

  const handleEdit = (id) => navigate(`/applications/${id}`);

  const handleDelete = (id, company) => {
    if (window.confirm(`Delete application for ${company}?`)) {
      deleteApplication(id);
    }
  };

  const getCompanyLogo = (companyName) => {
    if (!companyName) return '';
    const firstWord = companyName.trim().split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
    
    const domainMap = {
      google: 'google.com',
      meta: 'meta.com',
      amazon: 'amazon.com',
      microsoft: 'microsoft.com',
      apple: 'apple.com',
      netflix: 'netflix.com'
    };

    if (domainMap[firstWord]) {
      return `https://logo.clearbit.com/${domainMap[firstWord]}`;
    }
    
    return `https://logo.clearbit.com/${firstWord}.com`;
  };

  return (
    <div className="w-full overflow-x-auto bg-slate-800 rounded-xl shadow-sm border border-slate-700">
      <table className="w-full border-collapse text-left text-sm text-slate-200">
        <thead>
          <tr>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap">Company</th>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap">Role</th>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap">Status</th>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap">Salary</th>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap">Applied Date</th>
            <th className="p-4 text-xs font-semibold uppercase text-slate-400 bg-slate-900 border-b border-slate-700 whitespace-nowrap text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {applications.map(app => (
            <tr key={app.id} className="hover:bg-white/5 transition-colors group">
              <td className="p-4 align-middle">
                <div className="flex items-center gap-3 font-medium min-w-37.5">
                  <img 
                    src={getCompanyLogo(app.company)} 
                    alt="" 
                    className="w-7 h-7 rounded bg-white border border-slate-700 p-0.5 object-contain shrink-0"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      if (e.target.nextSibling) {
                        e.target.nextSibling.style.display = 'flex';
                      }
                    }}
                  />
                  <div className="w-7 h-7 rounded bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-200 font-bold text-xs shrink-0" style={{ display: 'none' }}>
                    {app.company ? app.company.charAt(0).toUpperCase() : '?'}
                  </div>
                  <span className="truncate">{app.company}</span>
                </div>
              </td>
              <td className="p-4 align-middle min-w-50">
                <div className="flex flex-col gap-1.5">
                  <span className="font-semibold text-slate-200 truncate">{app.role}</span>
                  {app.tags && app.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {app.tags.map((tag, i) => (
                        <span key={i} className="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[0.6rem] font-bold uppercase border border-slate-700 tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </td>
              <td className="p-4 align-middle"><Badge status={app.status} /></td>
              <td className="p-4 align-middle text-slate-400 whitespace-nowrap">{app.salary ? `$${Number(app.salary).toLocaleString()}` : '-'}</td>
              <td className="p-4 align-middle text-slate-400 whitespace-nowrap">{app.appliedDate ? format(parseISO(app.appliedDate), 'MMM d, yyyy') : '-'}</td>
              <td className="p-4 align-middle">
                <div className="flex items-center justify-end gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  <button 
                    className={`p-1.5 rounded-md transition-colors flex items-center justify-center ${app.isBookmarked ? 'text-indigo-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
                    onClick={() => toggleBookmark(app.id)}
                    title="Bookmark"
                  >
                    <Bookmark size={16} fill={app.isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                  <button className="p-1.5 rounded-md transition-colors flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-indigo-400" onClick={() => handleEdit(app.id)} title="Edit">
                    <Edit size={16} />
                  </button>
                  <button className="p-1.5 rounded-md transition-colors flex items-center justify-center text-slate-400 hover:bg-red-500/20 hover:text-red-400" onClick={() => handleDelete(app.id, app.company)} title="Delete">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
