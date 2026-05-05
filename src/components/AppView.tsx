import React from 'react';
import { motion } from 'motion/react';
import { X, TrendingDown, Clock, MousePointer2, AlertCircle, Calendar } from 'lucide-react';
import { UsageData, WittyInsights, DayRating } from '../types';
import CalendarView from './CalendarView';

interface AppViewProps {
  onClose: () => void;
  data: UsageData;
  insights: WittyInsights | null;
  history: DayRating[];
}

export default function AppView({ onClose, data, insights, history }: AppViewProps) {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-50 bg-white dark:bg-zinc-950 flex flex-col overflow-hidden"
      id="detailed-app-view"
    >
      <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-zinc-500" />
          <h2 className="text-lg font-bold tracking-tight dark:text-white">Daily Report</h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
          id="close-app-button"
        >
          <X size={20} className="dark:text-zinc-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-12 scrollbar-hide">
        {/* Calendar Section */}
        <CalendarView history={history} />

        {/* Witty Paragraph */}
        <section className="bg-zinc-900 text-white p-6 rounded-[2.5rem] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertCircle size={80} />
          </div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">The Honest Truth</h3>
          </div>
          <p className="text-lg font-medium leading-relaxed italic">
            "{insights?.detailedParagraph || "No insights yet. Tap the save button to analyze your habits."}"
          </p>
          
          <div className="mt-6 pt-6 border-t border-zinc-800 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Grade</p>
              <p className="text-3xl font-black">{insights?.usageGrade || '?'}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Tip</p>
              <p className="text-xs font-bold text-zinc-300 truncate max-w-[150px]">{insights?.recommendation || 'Go outside.'}</p>
            </div>
          </div>
        </section>

        {/* Top Apps */}
        <section className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 px-2 flex items-center gap-2">
            <div className="w-1 h-3 bg-zinc-400 rounded-full" />
            Time Sinks
          </h3>
          <div className="space-y-3">
            {data.topApps.map((app, index) => (
              <div key={app.name} className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-100 dark:border-zinc-800">
                <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-800 rounded-2xl flex items-center justify-center font-black text-zinc-500">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-bold dark:text-white">{app.name}</p>
                  <p className="text-xs text-zinc-500">{app.minutes} mins wasted</p>
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full text-[10px] font-bold dark:text-zinc-400">
                  {Math.round((app.minutes / data.screenTimeMinutes) * 100)}%
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Notification Tap Info */}
        <section className="grid grid-cols-3 gap-3">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-center">
            <MousePointer2 className="text-zinc-400 mb-2 mx-auto" size={18} />
            <p className="text-[8px] uppercase font-bold text-zinc-500 tracking-wider">Tap King</p>
            <p className="text-sm font-bold dark:text-white truncate">{data.mostTappedNotificationApp}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-center">
            <TrendingDown className="text-zinc-400 mb-2 mx-auto" size={18} />
            <p className="text-[8px] uppercase font-bold text-zinc-500 tracking-wider">Unlocks</p>
            <p className="text-sm font-bold dark:text-white">{data.unlocks}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-center">
            <Clock size={18} className="text-zinc-400 mb-2 mx-auto" />
            <p className="text-[8px] uppercase font-bold text-zinc-500 tracking-wider">Avg Sess</p>
            <p className="text-sm font-bold dark:text-white">{data.avgSessionMinutes}m</p>
          </div>
        </section>
      </div>

      <div className="p-6 text-center text-zinc-400 text-[10px] font-bold uppercase tracking-widest border-t border-zinc-100 dark:border-zinc-800">
        Stop staring at me.
      </div>
    </motion.div>
  );
}
