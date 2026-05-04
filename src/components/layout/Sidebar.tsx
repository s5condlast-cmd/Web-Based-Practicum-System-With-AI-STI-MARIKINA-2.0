import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard as LayoutDashboardIcon, 
  Settings as SettingsIcon,
  GraduationCap as GraduationCapIcon,
  FileText as FileTextIcon, 
  BarChart as BarChartIcon, 
  Activity as ActivityIcon,
  CheckCircle as CheckCircleIcon,
  ClipboardCheck as ClipboardCheckIcon,
  Users as UsersIcon,
  Calendar as CalendarIcon,
  BookOpen as BookOpenIcon,
  UserCircle as UserCircleIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  LogOut as LogOutIcon,
  Award as AwardIcon,
  ClipboardList as ClipboardListIcon,
  UserCheck as UserCheckIcon
} from 'lucide-react';
import { Role } from '@/src/types';

interface SidebarProps {
  role: Role;
  onLogout: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, onLogout, isOpen, onToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { group: 'Overview', items: [
            { to: '/admin', icon: LayoutDashboardIcon, label: 'Dashboard' },
            { to: '/admin/monitoring', icon: ActivityIcon, label: 'Monitoring' },
          ]},
          { group: 'Management', items: [
            { to: '/admin/users', icon: GraduationCapIcon, label: 'Users' },
            { to: '/admin/advisers', icon: ClipboardCheckIcon, label: 'Advisers' },
            { to: '/admin/students', icon: GraduationCapIcon, label: 'Students' },
            { to: '/admin/documents', icon: FileTextIcon, label: 'Documents' },
            { to: '/admin/reports', icon: BarChartIcon, label: 'Reports' },
          ]},
          { group: 'System', items: [
            { to: '/admin/settings', icon: SettingsIcon, label: 'Settings' },
          ]},
        ];
      case 'adviser':
        return [
          { group: 'Overview', items: [
            { to: '/adviser', icon: LayoutDashboardIcon, label: 'Dashboard' },
          ]},
          { group: 'Review', items: [
            { to: '/adviser/students', icon: GraduationCapIcon, label: 'My Students' },
            { to: '/adviser/review', icon: SearchIcon, label: 'Review Docs' },
            { to: '/adviser/approvals', icon: CheckCircleIcon, label: 'Approvals' },
          ]},
          { group: 'Account', items: [
            { to: '/adviser/notifications', icon: BellIcon, label: 'Notifications' },
            { to: '/adviser/profile', icon: UserCircleIcon, label: 'My Profile' },
          ]},
        ];
      case 'student':
        return [
          { group: 'Overview', items: [
            { to: '/student', icon: LayoutDashboardIcon, label: 'Dashboard' },
          ]},
          { group: 'Before OJT', items: [
            { to: '/student/resume', icon: FileTextIcon, label: 'Resume' },
            { to: '/student/consent', icon: UserCheckIcon, label: 'Letter of Consent' },
            { to: '/student/moa', icon: UsersIcon, label: 'MOA' },
            { to: '/student/endorsement', icon: ClipboardCheckIcon, label: 'Endorsement' },
          ]},
          { group: 'In OJT', items: [
            { to: '/student/journal', icon: BookOpenIcon, label: 'Journal' },
            { to: '/student/dtr', icon: CalendarIcon, label: 'DTR' },
            { to: '/student/training-plan', icon: ClipboardListIcon, label: 'Training Plan' },
          ]},
          { group: 'Final', items: [
            { to: '/student/evaluation', icon: CheckCircleIcon, label: 'Evaluation' },
            { to: '/student/completion', icon: AwardIcon, label: 'Completion' },
          ]},
          { group: 'Account', items: [
            { to: '/student/notifications', icon: BellIcon, label: 'Notifications' },
            { to: '/student/profile', icon: UserCircleIcon, label: 'My Profile' },
          ]},
        ];
    }
  };

  const linkGroups = getLinks();

  return (
    <motion.aside 
      initial={false}
      animate={{ 
        width: isCollapsed ? '80px' : '220px',
        x: isDesktop ? 0 : (isOpen ? 0 : -220)
      }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-screen z-30 shrink-0 transition-[transform] duration-300",
        isDesktop ? "sticky top-0" : "fixed top-0 left-0"
      )}
    >
      <div className={cn("flex items-center min-h-[88px]", isCollapsed ? "justify-center" : "justify-between px-6")}>
        <div className={cn("flex items-center gap-3 overflow-hidden", isCollapsed && "justify-center")}>
          <div className="w-9 h-9 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center shrink-0">
            <GraduationCapIcon size={20} />
          </div>
          <AnimatePresence>
            {(!isCollapsed || !isDesktop) && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col leading-tight overflow-hidden"
              >
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap text-zinc-900 dark:text-zinc-100 leading-none">
                  Web-Based Practicum
                </span>
                <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 tracking-wide mt-0.5 whitespace-nowrap">
                  {role === 'student' ? 'Student Portal' : role === 'admin' ? 'Admin System' : 'Adviser Dashboard'}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-4 top-8 w-8 h-8 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:text-zinc-100 shadow-sm z-30 transition-colors hidden md:flex"
        >
          {isCollapsed ? <ChevronRightIcon size={16} /> : <ChevronLeftIcon size={16} />}
        </button>
      </div>
      
      <nav className="px-3 flex-1 flex flex-col gap-0.5 overflow-y-auto mt-2 custom-scrollbar">
        {linkGroups.map((section, sIdx) => (
          <div key={section.group} className={cn(sIdx > 0 && "mt-4")}>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5 px-3 block whitespace-nowrap"
              >
                {section.group}
              </motion.span>
            )}
            {isCollapsed && sIdx > 0 && (
              <div className="mx-3 mb-1.5 border-t border-zinc-100 dark:border-zinc-800" />
            )}
            {section.items.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/admin' || link.to === '/adviser' || link.to === '/student'}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group relative',
                  isActive 
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm' 
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800',
                  isCollapsed && 'justify-center'
                )}
              >
                {({ isActive }) => (
                  <>
                    <link.icon size={18} className={cn("transition-colors shrink-0", isActive ? "text-white dark:text-zinc-950" : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:hover:text-zinc-100")} />
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="whitespace-nowrap"
                      >
                        {link.label}
                      </motion.span>
                    )}
                    {isActive && !isCollapsed && (
                      <motion.div layoutId="active-pill" className="absolute left-0 w-1 h-5 bg-white dark:bg-zinc-950 rounded-r-full" />
                    )}
                    {isCollapsed && isActive && (
                      <motion.div layoutId="active-pill-collapsed" className="absolute left-0 w-1 h-5 bg-zinc-900 dark:bg-zinc-100 rounded-r-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      
      <div className="p-3 mt-auto">
        <button
          onClick={onLogout}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative w-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800',
            isCollapsed && 'justify-center'
          )}
        >
          <LogOutIcon size={18} className="transition-colors shrink-0 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-100" />
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="whitespace-nowrap"
            >
              Log Out
            </motion.span>
          )}
        </button>
      </div>
    </motion.aside>
  );
};
