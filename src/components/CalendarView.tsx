import React from 'react';
import { motion } from 'motion/react';
import { DayRating } from '../types';

interface CalendarViewProps {
  history: DayRating[];
}

const getGradeColor = (grade: string) => {
  const g = grade.charAt(0).toUpperCase();
  switch (g) {
    case 'A': return 'bg-emerald-500 border-emerald-400/50';
    case 'B': return 'bg-blue-500 border-blue-400/50';
    case 'C': return 'bg-yellow-500 border-yellow-400/50';
    case 'D': return 'bg-orange-500 border-orange-400/50';
    case 'F': return 'bg-red-500 border-red-400/50';
    default: return 'bg-zinc-200 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-800';
  }
};

export default function CalendarView({ history }: CalendarViewProps) {
  const now = new Date();
  const currentMonth = now.toLocaleString('default', { month: 'long' });
  const year = now.getFullYear();
  
  // Get days in current month
  const daysInMonth = new Date(year, now.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, now.getMonth(), 1).getDay();

  const getDayRating = (day: number) => {
    const dateStr = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return history.find(h => h.date === dateStr);
  };

  return (
    <div className="space-y-4" id="calendar-view">
      <div className="flex justify-between items-end px-2">
        <div>
          <h3 className="text-xl font-black dark:text-white">{currentMonth}</h3>
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{year} Streak</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono text-zinc-400 italic">Daily Lock: 00:00</span>
        </div>
      </div>
      
      <div className="bg-zinc-50 dark:bg-zinc-900/50 p-5 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-7 gap-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <div key={i} className="text-[10px] font-black text-zinc-400 text-center mb-2">
              {day}
            </div>
          ))}
          
          {/* Empty slots for first week */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {/* Actual days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayData = getDayRating(day);
            const isToday = day === now.getDate();
            
            return (
              <motion.div
                key={day}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.01 }}
                className={`relative aspect-square rounded-xl border flex items-center justify-center text-[10px] font-black
                  ${dayData ? getGradeColor(dayData.grade) : 'bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800'}
                  ${dayData ? 'text-white shadow-lg' : 'text-zinc-400 dark:text-zinc-600'}
                  ${isToday ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-black' : ''}
                `}
              >
                {dayData?.grade || day}
                {isToday && !dayData && <div className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white dark:border-zinc-950" />}
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-zinc-200/50 dark:border-zinc-800 flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-zinc-400">
          <span>Self Control</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
            <div className="w-2.5 h-2.5 rounded-sm bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-sm bg-red-500" />
          </div>
          <span>Total Addiction</span>
        </div>
      </div>
    </div>
  );
}
