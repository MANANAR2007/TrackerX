import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { format, parseISO, startOfMonth, subMonths } from 'date-fns';
import { TrendingUp, Target, Activity, Award } from 'lucide-react';

const Analytics = () => {
  const { applications } = useApplications();

  const getLevel = (status) => {
    if (status === 'Offer') return 3;
    if (status === 'Interview') return 2;
    if (status === 'Applied') return 1;
    if (status === 'Rejected') return 2;
    return 0;
  };

  const appliedCount = applications.filter(a => getLevel(a.status) >= 1).length;
  const interviewCount = applications.filter(a => getLevel(a.status) >= 2).length;
  const offerCount = applications.filter(a => getLevel(a.status) >= 3).length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;

  const interviewRate = appliedCount > 0 ? Math.round((interviewCount / appliedCount) * 100) : 0;
  const offerRate = appliedCount > 0 ? Math.round((offerCount / appliedCount) * 100) : 0;

  const last6Months = Array.from({ length: 6 }).map((_, i) => {
    return startOfMonth(subMonths(new Date(), i));
  }).reverse();

  const trendData = last6Months.map(date => {
    const monthKey = format(date, 'MMM yyyy');

    const monthApps = applications.filter(app => {
      if (!app.appliedDate) return false;
      return format(parseISO(app.appliedDate), 'MMM yyyy') === monthKey;
    });

    return {
      month: format(date, 'MMM'),
      applied: monthApps.filter(a => getLevel(a.status) >= 1).length,
      interviews: monthApps.filter(a => getLevel(a.status) >= 2).length,
      offers: monthApps.filter(a => getLevel(a.status) >= 3).length,
      rejected: monthApps.filter(a => a.status === 'Rejected').length
    };
  });

  const platformDataMap = applications.reduce((acc, app) => {
    const platform = app.platform || 'Unknown';
    acc[platform] = (acc[platform] || 0) + 1;
    return acc;
  }, {});

  const platformData = Object.keys(platformDataMap)
    .map(key => ({ name: key, count: platformDataMap[key] }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-6 w-full">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold text-slate-200">Analytics Overview</h2>
        <p className="text-slate-400 text-sm">Detailed insights into your job search process.</p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={<Activity size={24} />} color="indigo" label="Interview Rate" value={`${interviewRate}%`} />
        <Stat icon={<Target size={24} />} color="emerald" label="Offer Rate" value={`${offerRate}%`} />
        <Stat icon={<Award size={24} />} color="purple" label="Total Offers" value={offerCount} />
        <Stat icon={<TrendingUp size={24} />} color="red" label="Rejected" value={rejectedCount} />
      </div>

      {/* CHARTS */}
      <div className="flex flex-col lg:flex-row gap-6 w-full">

        {/* 🔥 MAIN CHART (BIGGER) */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex-2">
          <h3 className="text-lg font-bold text-slate-200">Application Velocity</h3>

          <div className="h-87.5 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>

                <defs>
                  <linearGradient id="colorApplied" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>

                  <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>

                  <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                  </linearGradient>

                  <linearGradient id="colorRejected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#9CA3AF' }} />
                <YAxis tick={{ fill: '#9CA3AF' }} />
                <RechartsTooltip />

                <Area type="monotone" dataKey="applied" stroke="#6366F1" fill="url(#colorApplied)" strokeWidth={2} />
                <Area type="monotone" dataKey="interviews" stroke="#3B82F6" fill="url(#colorInterviews)" strokeWidth={2} />
                <Area type="monotone" dataKey="offers" stroke="#22C55E" fill="url(#colorOffers)" strokeWidth={2} />
                <Area type="monotone" dataKey="rejected" stroke="#EF4444" fill="url(#colorRejected)" strokeWidth={2} />

              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🔥 SMALLER PLATFORM CHART */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex-[1.2] max-w-md">
          <h3 className="text-lg font-bold text-slate-200">Top Platforms</h3>

          <div className="h-70 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fill: '#9CA3AF' }} />
                <RechartsTooltip />
                <Bar dataKey="count" fill="#6366F1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

const Stat = ({ icon, color, label, value }) => (
  <div className="flex items-center gap-4 p-5 bg-slate-800 border border-slate-700 rounded-xl">
    <div className={`w-12 h-12 flex items-center justify-center rounded-xl bg-${color}-500/15 text-${color}-400`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-2xl font-bold text-slate-200">{value}</p>
    </div>
  </div>
);

export default Analytics;