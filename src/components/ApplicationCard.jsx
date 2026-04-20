import React from 'react';
import { format, parseISO } from 'date-fns';
import { MapPin, DollarSign, Bookmark, Edit, Trash2 } from 'lucide-react';
import Badge from './ui/Badge';
import StatusTimeline from './StatusTimeline';
import { useApplications } from '../context/ApplicationContext';
import { useNavigate } from 'react-router-dom';

const ApplicationCard = ({ application }) => {
  const { deleteApplication, toggleBookmark } = useApplications();
  const navigate = useNavigate();

  const { id, company, role, location, salary, status, appliedDate, isBookmarked, tags } = application;

  const handleEdit = () => navigate(`/applications/${id}`);

  const handleDelete = () => {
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
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 lg:gap-6 p-5 rounded-xl bg-slate-800 border border-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-500/40 w-full group">
      
     
      <div className="flex items-center gap-4 flex-[1.5] w-full lg:min-w-62.5 shrink-0">
        <div className="relative shrink-0">
          <img 
            src={getCompanyLogo(company)} 
            alt={company} 
            className="w-12 h-12 rounded-lg object-contain bg-white border border-slate-700 p-1"
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.nextSibling) {
                e.target.nextSibling.style.display = 'flex';
              }
            }}
          />
          <div className="w-12 h-12 rounded-lg bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-200 font-bold text-xl" style={{ display: 'none' }}>
            {company ? company.charAt(0).toUpperCase() : '?'}
          </div>
        </div>
        
        <div className="flex flex-col min-w-0">
          <h3 className="text-base font-semibold text-slate-200 leading-snug mb-0.5 truncate">{role}</h3>
          <p className="text-sm text-slate-400 font-medium mb-1 truncate">{company}</p>
          <div className="flex items-center gap-3 text-xs text-slate-400 flex-wrap">
            {location && (
              <span className="flex items-center gap-1 shrink-0">
                <MapPin size={12} className="text-slate-500" /> {location}
              </span>
            )}
            {salary && (
              <span className="flex items-center gap-1 shrink-0">
                <DollarSign size={12} className="text-slate-500" /> {Number(salary).toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      
      <div className="flex-1 flex items-center justify-start lg:justify-center w-full min-w-0">
        <div className="flex flex-wrap gap-2">
          {tags && tags.map((tag, i) => (
             <span key={i} className="bg-slate-900 text-slate-400 px-2 py-0.5 rounded text-[0.65rem] font-semibold uppercase border border-slate-700 tracking-wider whitespace-nowrap">
               {tag}
             </span>
          ))}
        </div>
      </div>

     
      <div className="flex-1 flex flex-col items-start lg:items-center gap-2 min-w-37.5 shrink-0 w-full">
        <StatusTimeline currentStatus={status} />
        <Badge status={status} />
      </div>

      
      <div className="flex items-center justify-between lg:justify-end gap-4 lg:gap-6 flex-1 w-full lg:w-auto shrink-0 mt-2 lg:mt-0">
        <span className="text-sm text-slate-400 font-medium whitespace-nowrap">
          {appliedDate ? format(parseISO(appliedDate), 'MMM d, yyyy') : ''}
        </span>
        <div className="flex items-center gap-1 shrink-0 bg-slate-900/50 p-1 rounded-lg border border-slate-700/50 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
          <button 
            className={`p-1.5 rounded-md transition-colors flex items-center justify-center ${isBookmarked ? 'text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            onClick={() => toggleBookmark(id)}
            title="Bookmark"
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
          <button className="p-1.5 rounded-md transition-colors flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-indigo-400" onClick={handleEdit} title="Edit">
            <Edit size={16} />
          </button>
          <button className="p-1.5 rounded-md transition-colors flex items-center justify-center text-slate-400 hover:bg-red-500/20 hover:text-red-400" onClick={handleDelete} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    
    </div>
  );
};

export default ApplicationCard;
