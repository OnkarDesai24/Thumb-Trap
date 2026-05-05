import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Bell, Unlock, Clock3, GraduationCap } from 'lucide-react';
import { UsageData, WittyInsights } from '../types';

interface UsageWidgetProps {
  data: UsageData;
  insights: WittyInsights | null;
  onClick: () => void;
  isLoading: boolean;
}

export default function UsageWidget({ data, insights, onClick, isLoading }: UsageWidgetProps) {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full max-w-sm aspect-square bg-zinc-900 text-white rounded-[2rem] p-6 shadow-2xl cursor-pointer flex flex-col justify-between border border-zinc-800"
      id="usage-widget"
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className="bg-zinc-800 p-2 rounded-xl">
            <Smartphone size={20} className="text-zinc-400" />
          </div>
          {insights?.usageGrade && (
            <div className="bg-zinc-800/50 px-3 py-1.5 rounded-xl border border-zinc-700 flex items-center gap-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">Grade</span>
              <span className="text-sm font-black text-white">{insights.usageGrade}</span>
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Screen Time</p>
          <p className="font-mono text-xl">
            {Math.floor(data.screenTimeMinutes / 60)}h {data.screenTimeMinutes % 60}m
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-zinc-800 rounded w-full"></div>
            <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-lg font-black leading-tight text-zinc-100 italic">
              "{insights?.widgetText || "Still scrolling? There are real people outside who probably miss your face. This glass rectangle isn't your friend."}"
            </p>
            <div className="flex items-center gap-1.5 opacity-40">
              <div className="w-1 h-1 rounded-full bg-zinc-500" />
              <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">
                Tap for more details
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col items-center p-2 rounded-2xl bg-zinc-800/30">
          <Bell size={12} className="text-zinc-500 mb-1" />
          <span className="text-[10px] font-mono text-zinc-400">{data.notificationCount}</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-2xl bg-zinc-800/30">
          <Unlock size={12} className="text-zinc-500 mb-1" />
          <span className="text-[10px] font-mono text-zinc-400">{data.unlocks}</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-2xl bg-zinc-800/30">
          <Clock3 size={12} className="text-zinc-500 mb-1" />
          <span className="text-[10px] font-mono text-zinc-400">{data.avgSessionMinutes}m</span>
        </div>
      </div>
    </motion.div>
  );
}
