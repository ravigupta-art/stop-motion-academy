import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Package, Trophy, User, Layers, LogOut, Globe, Flame } from 'lucide-react';
import { UserRole, Language, LearnerStats } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  setRole: (role: UserRole) => void;
  lang: Language;
  toggleLang: () => void;
  stats: LearnerStats;
}

export const Layout: React.FC<LayoutProps> = ({ children, role, setRole, lang, toggleLang, stats }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-surface border-r-2 border-outline p-6 sticky top-0 h-screen z-20">
        <div className="mb-8 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary border-2 border-black"></div>
            <h1 className="font-display font-bold text-2xl tracking-tight">StopMo</h1>
        </div>

        <nav className="flex-1 space-y-4">
          <Link to="/" className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${isActive('/') ? 'bg-primary text-white border-black shadow-pastel-sm' : 'border-transparent hover:bg-gray-100'}`}>
            <Home size={20} />
            <span className="font-bold">{lang === Language.EN ? 'Home' : 'घर'}</span>
          </Link>
          
          <Link to="/supplies" className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${isActive('/supplies') ? 'bg-secondary text-white border-black shadow-pastel-sm' : 'border-transparent hover:bg-gray-100'}`}>
            <Package size={20} />
            <span className="font-bold">{lang === Language.EN ? 'Supplies' : 'सामग्री'}</span>
          </Link>

           {role === UserRole.INSTRUCTOR && (
            <Link to="/instructor" className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${isActive('/instructor') ? 'bg-blue-400 text-white border-black shadow-pastel-sm' : 'border-transparent hover:bg-gray-100'}`}>
              <Layers size={20} />
              <span className="font-bold">Dashboard</span>
            </Link>
          )}
        </nav>

        <div className="mt-auto space-y-4 pt-6 border-t border-gray-200">
           {role === UserRole.LEARNER && (
             <div className="bg-bg p-4 rounded-xl border-2 border-outline">
                <div className="flex items-center justify-between mb-2">
                   <span className="text-sm font-bold text-gray-500 uppercase">XP</span>
                   <div className="flex items-center text-orange-500 font-bold gap-1">
                      <Flame size={16} fill="currentColor" /> {stats.streak}
                   </div>
                </div>
                <div className="text-2xl font-display font-bold mb-1">{stats.xp}</div>
                <div className="text-xs text-gray-500">Level: {stats.level}</div>
             </div>
           )}

            <button onClick={toggleLang} className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-black w-full">
               <Globe size={18} />
               <span>{lang === Language.EN ? 'Switch to Hindi' : 'Switch to English'}</span>
            </button>

            <button 
              onClick={() => setRole(role === UserRole.LEARNER ? UserRole.INSTRUCTOR : UserRole.LEARNER)}
              className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-black w-full"
            >
               <User size={18} />
               <span>Switch to {role === UserRole.LEARNER ? 'Instructor' : 'Learner'}</span>
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative pb-20 md:pb-0">
        <header className="md:hidden flex items-center justify-between p-4 bg-surface border-b-2 border-outline sticky top-0 z-30">
             <div className="font-display font-bold text-xl">StopMo</div>
             <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full border border-gray-300">
                <Flame size={16} className="text-orange-500" fill="currentColor"/>
                <span className="font-bold text-sm">{stats.streak}</span>
             </div>
        </header>
        <div className="p-4 md:p-8 max-w-6xl mx-auto w-full">
           {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t-2 border-outline p-2 flex justify-around z-30 pb-safe">
          <Link to="/" className={`p-3 rounded-full ${isActive('/') ? 'text-primary' : 'text-gray-400'}`}>
             <Home size={24} strokeWidth={isActive('/') ? 3 : 2} />
          </Link>
          <Link to="/supplies" className={`p-3 rounded-full ${isActive('/supplies') ? 'text-secondary' : 'text-gray-400'}`}>
             <Package size={24} strokeWidth={isActive('/supplies') ? 3 : 2} />
          </Link>
          <button onClick={() => setRole(role === UserRole.LEARNER ? UserRole.INSTRUCTOR : UserRole.LEARNER)} className={`p-3 rounded-full ${role === UserRole.INSTRUCTOR ? 'text-blue-500' : 'text-gray-400'}`}>
             <User size={24} />
          </button>
      </nav>
    </div>
  );
};