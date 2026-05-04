import React from 'react';
import { Bell as BellIcon, GraduationCap as GraduationCapIcon, Menu as MenuIcon, Moon as MoonIcon, Sun as SunIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { User as UserType } from '@/src/types';

interface TopbarProps {
  title: string;
  subtitle?: string;
  user: UserType | null;
  onMenuClick: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ title, subtitle, user, onMenuClick, theme, onToggleTheme }) => {
  const getRoute = (path: string) => {
    return user ? `/${user.role}/${path}` : `/${path}`;
  };

  return (
    <header className="h-[72px] bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-10 shrink-0 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 md:hidden transition-colors"
        >
          <MenuIcon size={20} />
        </button>
        <div>
          <h2 className="font-semibold text-base md:text-lg text-zinc-900 dark:text-zinc-100 tracking-tight line-clamp-1">{title}</h2>
          {subtitle && <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5 hidden sm:block">{subtitle}</p>}
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        {onToggleTheme && (
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          >
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
        )}
        <Link to={getRoute('notifications')} className="relative flex items-center gap-2 px-3 py-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hidden sm:flex">
          <div className="relative">
            <BellIcon size={18} />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-zinc-950 dark:bg-white border border-white dark:border-zinc-950 rounded-full"></span>
          </div>
          <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Notifications</span>
        </Link>
        
        <Link to={getRoute('profile')} className="flex items-center gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-lg py-1 px-2 transition-colors">
          <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 shrink-0">
            <GraduationCapIcon size={18} />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 truncate max-w-[130px]">
              {user?.role === 'student' ? 'John Dwayne B. Guaniso' : (user?.name || 'User')}
            </span>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              Profile
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};
