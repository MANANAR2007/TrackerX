import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import ApplicationCard from '../components/ApplicationCard';
import { Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Bookmarks = () => {
  const { applications } = useApplications();
  const bookmarkedApps = applications.filter(app => app.isBookmarked);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-slate-200">Saved Jobs</h2>
        <p className="text-slate-400 mt-1 text-sm">Your pinned job applications for quick access.</p>
      </div>

      {bookmarkedApps.length > 0 ? (
        <motion.div className="flex flex-col gap-4 w-full" layout>
          <AnimatePresence mode="popLayout">
            {bookmarkedApps.map((app) => (
              <motion.div
                layout
                key={app.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <ApplicationCard application={app} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center bg-slate-800 rounded-xl border border-slate-700 border-dashed w-full">
          <Bookmark size={48} className="text-slate-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-200 mb-2">No saved jobs</h3>
          <p className="text-slate-400 text-sm">You haven't bookmarked any applications yet.</p>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
