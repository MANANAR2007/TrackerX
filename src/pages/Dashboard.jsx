import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Briefcase, Calendar, Target, Activity, Clock } from 'lucide-react';
import { format, parseISO, startOfMonth, subMonths, isSameDay } from 'date-fns';

const Dashboard = () => {
  const { applications, upcomingReminders } = useApplications();

  const getLevel = (status) => {
    if (status === 'Offer') return 3;
    if (status === 'Interview') return 2;
    if (status === 'Applied') return 1;
    return 0;
  };

  const appliedCount = applications.filter(a => getLevel(a.status) >= 1).length;
  const interviewCount = applications.filter(a => getLevel(a.status) >= 2).length;
  const offerCount = applications.filter(a => getLevel(a.status) >= 3).length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;

  const interviewRate = appliedCount > 0 ? Math.round((interviewCount / appliedCount) * 100) : 0;
  const offerRate = appliedCount > 0 ? Math.round((offerCount / appliedCount) * 100) : 0;

  const statusData = [
    { name: 'Applied', value: appliedCount, color: '#9CA3AF' },
    { name: 'Interview', value: interviewCount, color: '#818CF8' },
    { name: 'Offer', value: offerCount, color: '#34D399' },
    { name: 'Rejected', value: rejectedCount, color: '#F87171' }
  ].filter(d => d.value > 0);

  const last6Months = Array.from({ length: 6 }).map((_, i) => startOfMonth(subMonths(new Date(), i))).reverse();
  const trendData = last6Months.map(date => {
    const monthKey = format(date, 'MMM yyyy');
    const monthApps = applications.filter(app => {
      if (!app.appliedDate) return false;
      return format(parseISO(app.appliedDate), 'MMM yyyy') === monthKey;
    });

    return {
      month: format(date, 'MMM'),
      applied: monthApps.length,
    };
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-xl">
          <p className="text-sm font-bold text-slate-200">{`${payload[0].name}: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-slate-700/30 text-slate-300">
            <Briefcase size={22} />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-medium text-slate-400 mb-1">Total Applications</h3>
            <p className="text-2xl font-bold text-slate-200">{applications.length}</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-indigo-500/15 text-indigo-400">
            <Activity size={22} />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-medium text-slate-400 mb-1">Interview Rate</h3>
            <p className="text-2xl font-bold text-slate-200">{interviewRate}%</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-emerald-500/15 text-emerald-400">
            <Target size={22} />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-medium text-slate-400 mb-1">Offer Rate</h3>
            <p className="text-2xl font-bold text-slate-200">{offerRate}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-6">
       
        <div className="flex flex-col gap-6">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-200 mb-6">Application Trend (6 Months)</h3>
            {applications.length > 0 ? (
              <div className="mt-4">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} allowDecimals={false} />
                    <RechartsTooltip cursor={{ fill: '#0B0F19' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.4)' }} />
                    <Area type="monotone" dataKey="applied" stroke="#6366F1" fill="url(#colorTrend)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-60 flex items-center justify-center text-slate-500 text-sm">
                <p>No trend data available.</p>
              </div>
            )}
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-200 mb-6">Pipeline Breakdown</h3>
            {applications.length > 0 ? (
              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  {statusData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: entry.color }}></span>
                      <span className="text-sm text-slate-300 font-medium">{entry.name} ({entry.value})</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-60 flex items-center justify-center text-slate-500 text-sm">
                <p>Pipeline is currently empty.</p>
              </div>
            )}
          </div>
        </div>

        
        <div className="flex flex-col gap-6">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm h-full">
            <div className="flex items-center gap-3 mb-6">
              <Calendar size={18} className="text-amber-400" />
              <h3 className="text-lg font-bold text-slate-200 m-0">Upcoming Interviews (Next 2 Days)</h3>
            </div>
            
            <div className="flex flex-col gap-4">
              {upcomingReminders.length > 0 ? (
                upcomingReminders.map(app => (
                  <div key={app.id} className="flex items-start gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 group hover:border-amber-500/40 transition-colors">
                    <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 font-mono shadow-inner shadow-amber-500/5">
                      <span className="text-xl font-bold leading-none">{format(parseISO(app.interviewDate), 'dd')}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">{format(parseISO(app.interviewDate), 'MMM')}</span>
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-100 truncate mb-0.5 group-hover:text-amber-100 transition-colors">{app.company}</h4>
                      <p className="text-xs text-slate-400 font-medium truncate mb-2">{app.role}</p>
                      
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-[10px] font-bold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full uppercase tracking-tight">
                          <Clock size={10} />
                          {format(parseISO(app.interviewDate), 'MMM d, h:mm a')}
                        </span>
                        {isSameDay(parseISO(app.interviewDate), new Date()) && (
                          <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full uppercase tracking-tighter">Today</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-4 text-slate-500 border-2 border-dashed border-slate-700/50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-slate-700/30 flex items-center justify-center">
                    <Clock size={24} className="opacity-40" />
                  </div>
                  <p className="text-sm font-medium">No upcoming interviews</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
