import React from 'react';

interface AndroidHomeProps {
  children: React.ReactNode;
}

export default function AndroidHome({ children }: AndroidHomeProps) {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8" id="android-home-container">
      <div className="relative w-full aspect-[9/16] md:aspect-video bg-zinc-100 dark:bg-black rounded-[3rem] overflow-hidden border-[8px] border-zinc-200 dark:border-zinc-800 shadow-2xl">
        {/* Background Image / Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-orange-500/20 opacity-50" />
        
        {/* Top Status Bar */}
        <div className="absolute top-0 inset-x-0 h-12 flex justify-between items-center px-8 text-xs font-bold text-zinc-600 dark:text-zinc-400 z-10">
          <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <div className="flex gap-2 items-center">
            <div className="w-4 h-2 rounded-full bg-current opacity-20" />
            <div className="w-4 h-2 rounded-full bg-current opacity-40" />
            <div className="w-8 h-2 rounded-full bg-green-500" />
          </div>
        </div>

        {/* Content Area */}
        <div className="absolute inset-0 pt-16 px-6 overflow-hidden">
          {children}
        </div>

        {/* Home Bar (Modern Android) */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
      </div>
    </div>
  );
}
