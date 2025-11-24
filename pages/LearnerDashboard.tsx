import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Lock, CheckCircle, ChevronRight, Star } from 'lucide-react';
import { DayModule, Language, LearnerStats } from '../types';

interface DashboardProps {
  days: DayModule[];
  stats: LearnerStats;
  lang: Language;
}

export const LearnerDashboard: React.FC<DashboardProps> = ({ days, stats, lang }) => {
  // Find current active day
  const activeDay = days.find(d => !d.isCompleted && !d.isLocked) || days[days.length - 1];

  const totalTasks = days.reduce((acc, day) => acc + day.tasks.length, 0);
  const completedTasks = days.reduce((acc, day) => acc + day.tasks.filter(t => t.completed).length, 0);
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Hero Section */}
      <div className="bg-surface border-2 border-outline rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-pastel">
         <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            
            {/* Progress Ring */}
            <div className="relative w-32 h-32 flex-shrink-0">
               <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#E5E5E5" strokeWidth="10" />
                  <circle 
                    cx="50" cy="50" r="40" 
                    fill="transparent" 
                    stroke="#F26D6D" 
                    strokeWidth="10" 
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * progressPercent) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
               </svg>
               <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-2xl font-display font-bold">{progressPercent}%</span>
               </div>
            </div>

            <div className="text-center md:text-left">
               <h2 className="text-3xl font-display font-bold mb-2">
                 {lang === Language.EN ? 'Welcome back, Creator!' : 'वापसी पर स्वागत है, निर्माता!'}
               </h2>
               <p className="text-gray-600 mb-4 max-w-md">
                 {lang === Language.EN ? `You're currently on Level: ${stats.level}. Keep up the great work!` : `आप वर्तमान में स्तर पर हैं: ${stats.level}। अच्छा काम करते रहें!`}
               </p>
               <Link to={`/day/${activeDay.id}`} className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold border-2 border-black hover:translate-y-1 hover:shadow-none shadow-pastel-sm transition-all">
                  <Play size={20} fill="currentColor" />
                  {lang === Language.EN ? 'Continue Workshop' : 'कार्यशाला जारी रखें'}
               </Link>
            </div>
         </div>
      </div>

      {/* Days Grid */}
      <div>
        <h3 className="text-xl font-display font-bold mb-4">{lang === Language.EN ? 'Your Journey' : 'आपकी यात्रा'}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {days.map((day) => (
             <div key={day.id} className={`group relative bg-surface rounded-2xl border-2 ${day.isLocked ? 'border-gray-200 bg-gray-50 opacity-80' : 'border-outline hover:border-primary transition-colors'}`}>
                {day.isLocked ? (
                   <div className="absolute inset-0 flex items-center justify-center z-10">
                      <Lock className="text-gray-400" size={32} />
                   </div>
                ) : (
                  <Link to={`/day/${day.id}`} className="absolute inset-0 z-10"></Link>
                )}
                
                <div className={`p-5 h-full flex flex-col ${day.isLocked ? 'blur-[1px]' : ''}`}>
                   <div className="flex justify-between items-start mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${day.id === activeDay.id ? 'bg-orange-100 text-orange-600 border-orange-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                         {lang === Language.EN ? `DAY 0${day.id}` : `दिन 0${day.id}`}
                      </span>
                      {day.isCompleted && <CheckCircle className="text-success" size={20} />}
                   </div>
                   
                   <h4 className="font-display font-bold text-lg mb-1 leading-tight group-hover:text-primary transition-colors">
                     {lang === Language.EN ? day.title : day.titleHi}
                   </h4>
                   <p className="text-sm text-gray-500 mb-4 line-clamp-2">{day.description}</p>
                   
                   <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-semibold text-gray-400">
                      <span>{day.tasks.length} Tasks</span>
                      {!day.isLocked && <ChevronRight size={16} />}
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>

    </div>
  );
};