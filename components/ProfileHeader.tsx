import React from 'react';
import { USER_PROFILE } from '../constants';
import { MapPin } from 'lucide-react';

export const ProfileHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-start justify-center py-20 px-2 animate-fade-in-down">
      
      {/* Avatar Section */}
     

      {/* Status Pill */}
      <div className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 backdrop-blur-md shadow-sm dark:shadow-none">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-xs font-medium text-slate-600 dark:text-white/70 tracking-wide uppercase">{USER_PROFILE.status}</span>
      </div>

      {/* Name Title */}
      <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-800 to-slate-500 dark:from-white dark:via-white dark:to-white/30 mb-6">
        {USER_PROFILE.name}
      </h1>

      <div className="flex flex-col md:flex-row md:items-end gap-6 w-full justify-between border-t border-slate-200 dark:border-white/10 pt-6">
        <div className="max-w-xl">
          <p className="text-xl md:text-2xl text-slate-600 dark:text-white/80 font-light leading-relaxed">
            {USER_PROFILE.bio}
          </p>
        </div>
        
        <div className="flex items-center gap-4 text-slate-500 dark:text-white/50">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-mono uppercase tracking-widest">{USER_PROFILE.location}</span>
        </div>
      </div>
    </div>
  );
};