import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ApplicationContext = createContext();

export const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  return context;
};

const DEFAULT_APPLICATIONS = [
  {
    id: 'initial-1',
    company: 'Google',
    role: 'Software Engineer',
    salary: 150000,
    location: 'Mountain View, CA',
    status: 'Interview',
    appliedDate: new Date(new Date().setDate(new Date().getDate() - 20)).toISOString(),
    interviewDate: new Date(new Date().getTime() + 36 * 60 * 60 * 1000).toISOString(), // ~36 hours from now
    platform: 'Manual Entry',
    isBookmarked: true,
    tags: ['React', 'Fullstack']
  },
  {
    id: 'initial-2',
    company: 'Meta',
    role: 'Product Designer',
    salary: 140000,
    location: 'Menlo Park, CA',
    status: 'Applied',
    appliedDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    platform: 'Manual Entry',
    isBookmarked: false,
    tags: ['UI/UX', 'Design']
  }
];

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage('jobflow_applications', DEFAULT_APPLICATIONS);
  const [viewMode, setViewMode] = useLocalStorage('jobflow_view_mode', 'card'); // 'card' or 'table'

  const addApplication = (app) => {
    setApplications((prev) => [...prev, { ...app, id: crypto.randomUUID(), tags: app.tags || [] }]);
  };

  const bulkAddApplications = (newApps) => {
    setApplications((prev) => {
      const existingIds = new Set(prev.map(app => app.id));
      const appsToAdd = newApps.filter(app => !existingIds.has(app.id));
      return [...prev, ...appsToAdd];
    });
  };

  const updateApplication = (id, updatedData) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedData } : app))
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const toggleBookmark = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, isBookmarked: !app.isBookmarked } : app
      )
    );
  };

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark'); // Force dark theme
  }, []);

  // Derived state: Reminders (Interviews within the next 48 hours)
  const upcomingReminders = React.useMemo(() => {
    const now = new Date();
    const fortyEightHours = new Date(now.getTime() + 48 * 60 * 60 * 1000);
    return applications.filter(app => {
      if (app.status !== 'Interview' || !app.interviewDate) return false;
      const intDate = new Date(app.interviewDate);
      return intDate >= now && intDate <= fortyEightHours;
    });
  }, [applications]);

  const value = {
    applications,
    addApplication,
    bulkAddApplications,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    viewMode,
    setViewMode,
    upcomingReminders
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};
