import React from 'react';

const statuses = ['Applied', 'Interview', 'Offer'];

const StatusTimeline = ({ currentStatus }) => {
  const isRejected = currentStatus === 'Rejected';
  let currentIndex = statuses.indexOf(currentStatus);
  if (isRejected) currentIndex = 0;

  return (
    <div className="flex items-center gap-1.5">
      {statuses.map((status, index) => {
        const isCompleted = index <= currentIndex && !isRejected;
        const isActive = index === currentIndex && !isRejected;
        const isError = isRejected && index === 0;

        let nodeClass = 'w-2.5 h-2.5 rounded-full border-2 shrink-0 transition-colors duration-300';
        if (isCompleted) nodeClass += ' bg-indigo-500 border-indigo-500';
        else if (isActive) nodeClass += ' bg-slate-800 border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]';
        else if (isError) nodeClass += ' bg-red-500 border-red-500';
        else nodeClass += ' bg-slate-800 border-slate-700';

        return (
          <div key={status} className="flex items-center gap-1.5">
            <div className={nodeClass} title={status}></div>
            {index < statuses.length - 1 && (
              <div className={`h-0.5 w-4 shrink-0 transition-colors duration-300 rounded ${index < currentIndex && !isRejected ? 'bg-indigo-500' : 'bg-slate-700'}`}></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatusTimeline;
